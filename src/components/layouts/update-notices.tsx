import axios from "axios";
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Button, Modal } from "rsuite";
import {
  putOffAnswerKeys,
  readPutOffAnswer,
  rememberPutOffAnswer,
} from "@/libs/auth/put-off-answers";
import { markSignedOut } from "@/libs/auth/session-store";
import { useSession } from "@/libs/hooks/use-user";
import { privacyNoticePath } from "@/libs/privacy/privacy-notice";
import { runningBuild, useDeployedBuild } from "@/services/app-version";
import {
  acceptNotice,
  pendingNoticesOf,
  useNotices,
  type IPendingNotice,
  type NoticeKind,
} from "@/services/notices";

const applicationName = "Task Manager";

const noticeOwners: Record<NoticeKind, string> = {
  application: applicationName,
  iam: "VTK IAM",
};

const cancelledNoticeKeys: Record<NoticeKind, string> = {
  application: putOffAnswerKeys.applicationNotice,
  iam: putOffAnswerKeys.iamNotice,
};

// "Got it" cannot be pressed at once: a dialog that appears or changes under a
// pointer must not record a consent with a click meant for something else.
const armingDelayInMilliseconds = 700;

/**
 * Stands for the offered build when the code of a page failed to load. It names
 * the running build, so "Cancel" does not also silence a failure after a later
 * deployment.
 */
const failedChunkBuild = `chunk-load-failed-${runningBuild}`;

interface IAcceptanceFailure {
  kind: NoticeKind;
  version: string;
  code: string;
}

const describeAcceptanceFailure = (
  failure: IAcceptanceFailure | null,
  notice: IPendingNotice
) => {
  if (!failure || failure.kind !== notice.kind) return null;
  if (failure.code === "version_changed") {
    return "The notice just got a newer version, please read it again.";
  }
  if (failure.version !== notice.version) return null;
  return failure.code === "withdrawal_pending"
    ? "Not recorded, because you have asked to withdraw your consent."
    : "Your answer could not be recorded. Please try again.";
};

/**
 * The two dialogs of ADR-021 of VTK IAM, never at the same time: the personal
 * data notices first, then the new build. "Cancel" records nothing on the
 * server; this tab remembers it and asks again only for a later version or in
 * a new tab (D91).
 */
const UpdateNotices = () => {
  const { pathname } = useLocation();
  const isSignedIn = useSession().status === "signed-in";
  const { notices, isReading, markAccepted, reload } = useNotices(isSignedIn);
  const deployedBuild = useDeployedBuild();
  const [hasChunkFailed, setHasChunkFailed] = useState(false);

  useEffect(() => {
    const markChunkFailure = () => setHasChunkFailed(true);
    window.addEventListener("vite:preloadError", markChunkFailure);
    return () =>
      window.removeEventListener("vite:preloadError", markChunkFailure);
  }, []);

  const [cancelledVersions, setCancelledVersions] = useState<
    Record<NoticeKind, string | null>
  >(() => ({
    application: readPutOffAnswer(cancelledNoticeKeys.application),
    iam: readPutOffAnswer(cancelledNoticeKeys.iam),
  }));
  const [dismissedBuild, setDismissedBuild] = useState(() =>
    readPutOffAnswer(putOffAnswerKeys.build)
  );
  const [isAccepting, setIsAccepting] = useState(false);
  const [failure, setFailure] = useState<IAcceptanceFailure | null>(null);

  // The notice page opens in a new tab from the dialog, and must stay readable.
  const noticeToShow =
    isSignedIn && pathname !== privacyNoticePath
      ? (pendingNoticesOf(notices).find(
          (notice) => notice.version !== cancelledVersions[notice.kind]
        ) ?? null)
      : null;
  const newerBuild =
    deployedBuild && deployedBuild !== runningBuild ? deployedBuild : null;
  const candidateBuild = hasChunkFailed
    ? (newerBuild ?? failedChunkBuild)
    : newerBuild;
  const offeredBuild =
    candidateBuild === dismissedBuild ? null : candidateBuild;

  // A dialog that is open is never turned into the other one: a click meant to
  // reload must not record an acceptance of a notice nobody has read. So the
  // build dialog stays until it is answered, and it does not open while the
  // notices are still being read, because the notice goes first.
  const [shownDialog, setShownDialog] = useState<NoticeKind | "build" | null>(
    null
  );
  let nextDialog: NoticeKind | "build" | null = null;
  if (shownDialog === "build" && offeredBuild) nextDialog = "build";
  else if (noticeToShow) nextDialog = noticeToShow.kind;
  else if (offeredBuild && !isReading) nextDialog = "build";
  if (nextDialog !== shownDialog) setShownDialog(nextDialog);

  const shownNoticeKey =
    noticeToShow && nextDialog === noticeToShow.kind
      ? `${noticeToShow.kind}-${noticeToShow.version}`
      : null;
  const [armedNoticeKey, setArmedNoticeKey] = useState<string | null>(null);
  useEffect(() => {
    if (!shownNoticeKey) return undefined;
    const timer = window.setTimeout(
      () => setArmedNoticeKey(shownNoticeKey),
      armingDelayInMilliseconds
    );
    return () => {
      window.clearTimeout(timer);
      setArmedNoticeKey(null);
    };
  }, [shownNoticeKey]);

  const cancelNotice = ({ kind, version }: IPendingNotice) => {
    rememberPutOffAnswer(cancelledNoticeKeys[kind], version);
    setCancelledVersions((versions) => ({ ...versions, [kind]: version }));
  };

  const dismissBuild = (build: string) => {
    rememberPutOffAnswer(putOffAnswerKeys.build, build);
    setDismissedBuild(build);
  };

  const accept = async ({ kind, version }: IPendingNotice) => {
    setIsAccepting(true);
    setFailure(null);
    try {
      await acceptNotice(kind, version);
      markAccepted(kind, version);
    } catch (error) {
      const response = axios.isAxiosError(error) ? error.response : undefined;
      // The person pressed a button, so leaving for the sign-in is expected.
      if (response?.status === 401) {
        markSignedOut();
        window.location.assign("/auth/login");
        return;
      }
      setFailure({
        kind,
        version,
        code: String(response?.data?.error ?? ""),
      });
      // 409: read again, so the dialog shows the new version or closes.
      // "Got it" stays busy meanwhile, so the old version is not sent twice.
      if (response?.status === 409) await reload();
    } finally {
      setIsAccepting(false);
    }
  };

  if (noticeToShow && nextDialog === noticeToShow.kind) {
    const owner = noticeOwners[noticeToShow.kind];
    const failureMessage = describeAcceptanceFailure(failure, noticeToShow);
    return (
      <Modal
        // A new version is a new dialog, never new text in an open one.
        key={shownNoticeKey}
        open
        size="xs"
        // A click beside the dialog is not an answer.
        backdrop="static"
        onClose={() => cancelNotice(noticeToShow)}
      >
        <Modal.Header>
          <Modal.Title className="!whitespace-normal">
            New version of the {owner} personal data notice
          </Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <div className="flex flex-col gap-3">
            <p>
              {owner} has updated its notice since the version you agreed to.
              Please read the new one.
            </p>
            <a
              href={noticeToShow.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold underline"
            >
              Read the notice (version {noticeToShow.version}, opens in a new
              tab)
            </a>
            {noticeToShow.hasSensitiveData ? (
              <p>
                This application keeps some data that the law treats as
                sensitive personal data. The notice says which.
              </p>
            ) : null}
            <p>
              Pressing "Got it" means you agree to version{" "}
              {noticeToShow.version} of the notice.
            </p>
            <p className="opacity-70">
              "Cancel" stops asking in this tab; you are asked again the next
              time you open the application.
            </p>
            {failureMessage ? (
              <p role="alert" className="text-red-600">
                {failureMessage}
              </p>
            ) : null}
          </div>
        </Modal.Body>
        <Modal.Footer>
          <Button autoFocus onClick={() => cancelNotice(noticeToShow)}>
            Cancel
          </Button>
          <Button
            appearance="primary"
            loading={isAccepting}
            disabled={armedNoticeKey !== shownNoticeKey}
            onClick={() => void accept(noticeToShow)}
          >
            Got it
          </Button>
        </Modal.Footer>
      </Modal>
    );
  }

  if (nextDialog !== "build" || !offeredBuild) return null;

  return (
    <Modal
      key="build"
      open
      size="xs"
      backdrop="static"
      onClose={() => dismissBuild(offeredBuild)}
    >
      <Modal.Header>
        <Modal.Title>A new version is available</Modal.Title>
      </Modal.Header>
      <Modal.Body>
        {hasChunkFailed
          ? `This page could not be loaded, probably because ${applicationName} was just updated. "Got it" reloads it, and you do not need to sign in again.`
          : `${applicationName} has just been updated. "Got it" reloads the page, and you do not need to sign in again. Unsaved changes are lost; press "Cancel" if you want to copy them first.`}
      </Modal.Body>
      <Modal.Footer>
        <Button autoFocus onClick={() => dismissBuild(offeredBuild)}>
          Cancel
        </Button>
        <Button appearance="primary" onClick={() => window.location.reload()}>
          Got it
        </Button>
      </Modal.Footer>
    </Modal>
  );
};

export default UpdateNotices;
