/**
 * The answer of GET /auth/notices: VTK IAM's GET /api/v1/notices passed on by
 * the backend (ADR-021 of VTK IAM). Only "update_pending" opens a dialog.
 */
export type NoticeKind = "iam" | "application";

export interface INoticeState {
  status: "current" | "update_pending" | "consent_required" | "none";
  version: string | null;
  url: string | null;
  has_sensitive_data?: boolean;
}

export type INotices = Record<NoticeKind, INoticeState>;

export interface IPendingNotice {
  kind: NoticeKind;
  version: string;
  url: string;
  hasSensitiveData: boolean;
}
