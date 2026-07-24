export default function FilterBar({ active, onChange }) {
  return (
    <>
      <button
        className={active === "all" ? "active" : ""}
        onClick={() => onChange("all")}
      >
        All
      </button>
      <button
        className={active === "new" ? "active" : ""}
        onClick={() => onChange("new")}
      >
        New
      </button>
      <button
        className={active === "in_progress" ? "active" : ""}
        onClick={() => onChange("in_progress")}
      >
        In progress
      </button>
      <button
        className={active === "closed" ? "active" : ""}
        onClick={() => onChange("closed")}
      >
        Closed
      </button>
    </>
  );
}
