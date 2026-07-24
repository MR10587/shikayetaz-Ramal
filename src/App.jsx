import fetchComplaints from "./api/complaints.js";
import { useEffect, useState } from "react";
import FilterBar from "./components/FilterBar.jsx";
import ComplaintsList from "./components/ComplaintList.jsx";

export default function App() {
  const [complaints, setComplaints] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadComplaints() {
      const data = await fetchComplaints();
      setComplaints(data);
      setLoading(false);
    }

    loadComplaints();
  }, []);

  if (loading) {
    return <h2>Loading...</h2>
  }

  const filteredComplaints =
    filter === "all"
      ? complaints
      : complaints.filter((complaint) => complaint.status === filter);

  return (
    <>
      <FilterBar active={filter} onChange={setFilter} />
      <ComplaintsList items={filteredComplaints} />
    </>
  );
}
