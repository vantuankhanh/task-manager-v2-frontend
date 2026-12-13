import axios from "axios";
import { runWithSessionLock } from "@/libs/auth/session-lock";
import type { INotices, IPendingNotice, NoticeKind } from "./notices.types";

// Plain axios on purpose: the interceptors of the shared client refresh the
// session and leave for the sign-in page, which a question asked in the
// background must never do.

const apiBaseUrl = import.meta.env.VITE_BASE_URL;

// The backend may have to refresh the session and then ask the IAM.
const requestOptions = { withCredentials: true, timeout: 20000 };

/** Null when there is nothing to ask (an older IAM answers 204). */
export const fetchNotices = () =>
  runWithSessionLock(async () => {
    const response = await axios.get(`${apiBaseUrl}/auth/notices`, requestOptions);
    return response.status === 204 ? null : (response.data as INotices);
  });

export const acceptNotice = (notice: NoticeKind, version: string) =>
  runWithSessionLock(async () => {
    await axios.post(
      `${apiBaseUrl}/auth/notices/acceptances`,
      { notice, version },
      requestOptions,
    );
  });

/** The notices to ask about, this application's own before the IAM's. */
export const pendingNoticesOf = (notices: INotices | null): IPendingNotice[] =>
  (["application", "iam"] as const).flatMap((kind) => {
    const notice = notices?.[kind];
    if (notice?.status !== "update_pending" || !notice.version || !notice.url) {
      return [];
    }
    return [
      {
        kind,
        version: notice.version,
        url: notice.url,
        hasSensitiveData: notice.has_sensitive_data === true,
      },
    ];
  });
