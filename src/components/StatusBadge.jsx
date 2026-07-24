export default function StatusBadge({ status }) {
  return (
    <p className={`badge--${status}`}>Complaint's status: {status}</p>
  );
}
