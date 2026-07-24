// Status badges use the exact semantic palette from Brand Guideline §1 —
// clean, emoji-free system text.

export type Status =
  | "PENDING"
  | "AWAITING"
  | "APPROVED"
  | "ACCEPTED"
  | "ONGOING"
  | "FINISHED"
  | "REJECTED";

const styles: Record<Status, string> = {
  PENDING: "bg-status-pending-bg text-status-pending-fg",
  AWAITING: "bg-status-pending-bg text-status-pending-fg",
  APPROVED: "bg-status-approved-bg text-status-approved-fg",
  ACCEPTED: "bg-status-approved-bg text-status-approved-fg",
  ONGOING: "bg-status-ongoing-bg text-status-ongoing-fg",
  FINISHED: "bg-status-finished-bg text-status-finished-fg",
  REJECTED: "bg-status-rejected-bg text-status-rejected-fg",
};

export default function StatusBadge({
  status,
  detail,
}: {
  status: Status;
  /** Optional extra text, e.g. sessions remaining: "2/4". */
  detail?: string;
}) {
  return (
    <span className={`badge-pill font-semibold ${styles[status]}`}>
      {status}
      {detail ? <span className="ml-1.5 font-medium">{detail}</span> : null}
    </span>
  );
}
