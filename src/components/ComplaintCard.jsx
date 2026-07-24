import StatusBadge from "./StatusBadge.jsx";

export default function ComplaintCard({ complaint }) {
  return (
    <>
      <h1>Complaint's title: {complaint.title}</h1>
      <p>Complaint's district: {complaint.district}</p>
      <p>Complaint's date: {complaint.date}</p>
      <p>Complaint's priority: {complaint.priority}</p>
      <StatusBadge status={complaint.status} />
    </>
  );
}
