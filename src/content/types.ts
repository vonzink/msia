export type ApprovalStatus = "approved" | "observed" | "draft";

export type ContentSource = "user" | "current-site" | "design-contract";

export type ApprovedContent<T> = Readonly<{
  value: T;
  status: ApprovalStatus;
  source: ContentSource;
}>;

export function publicValue<T>(content: ApprovedContent<T>): T | null {
  return content.status === "approved" ? content.value : null;
}
