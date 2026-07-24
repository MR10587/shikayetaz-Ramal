import ComplaintCard from "./ComplaintCard.jsx";

export default function ComplaintsList({ items }) {
  return items.length === 0 ? (
    <h1>No complaints found</h1>
  ) : (
    items.map((complaint) => (
      <ComplaintCard key={complaint.id} complaint={complaint} />
    ))
  );
}
