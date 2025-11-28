import { useState } from "react";
import students from "../data/students";
import Pagination from "../components/Pagination";

export default function StudentsPage() {
  const [page, setPage] = useState(1);
  const perPage = 10;

  const totalPages = Math.ceil(students.length / perPage);

  const currentStudents = students.slice(
    (page - 1) * perPage,
    page * perPage
  );

  return (
    <div className="container mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4">Student Records</h1>

      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          background: "white",
        }}
      >
        <thead>
          <tr style={{ background: "#f0f0f0" }}>
            <th style={{ padding: "12px", border: "1px solid #ccc" }}>ID</th>
            <th style={{ padding: "12px", border: "1px solid #ccc" }}>Name</th>
          </tr>
        </thead>

        <tbody>
          {currentStudents.map((student) => (
            <tr key={student.id}>
              <td style={{ padding: "12px", border: "1px solid #ccc" }}>
                {student.id}
              </td>
              <td style={{ padding: "12px", border: "1px solid #ccc" }}>
                {student.name}
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <Pagination
        page={page}
        totalPages={totalPages}
        next={() => setPage((p) => Math.min(p + 1, totalPages))}
        prev={() => setPage((p) => Math.max(p - 1, 1))}
      />
    </div>
  );
}
