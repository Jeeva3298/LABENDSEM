export default function StudentCard({ student }) {
  return (
    <div className="p-4 border rounded-lg shadow-sm">
      <h2 className="text-lg font-semibold">{student.name}</h2>
    </div>
  );
}
