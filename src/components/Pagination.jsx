export default function Pagination({ page, totalPages, next, prev }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        gap: "20px",
        marginTop: "20px",
      }}
    >
      <button
        onClick={prev}
        disabled={page === 1}
        style={{
          padding: "8px 16px",
          border: "1px solid #333",
          background: page === 1 ? "#ddd" : "#fff",
          cursor: page === 1 ? "not-allowed" : "pointer",
        }}
      >
        Previous
      </button>

      <span style={{ fontSize: "18px" }}>
        Page {page} of {totalPages}
      </span>

      <button
        onClick={next}
        disabled={page === totalPages}
        style={{
          padding: "8px 16px",
          border: "1px solid #333",
          background: page === totalPages ? "#ddd" : "#fff",
          cursor: page === totalPages ? "not-allowed" : "pointer",
        }}
      >
        Next
      </button>
    </div>
  );
}
