const students = Array.from({ length: 55 }).map((_, i) => ({
  id: i + 1,
  name: `Student ${i + 1}`,
}));

export default students;
