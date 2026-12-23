const StudentTable = ({ students, onDelete, onEdit }) => {
  if (students.length === 0) return <p>No students found.</p>;
  return (
    <table className="w-full bg-white shadow-md rounded">
      <thead>
        <tr className="border-b">
          <th className="p-3 text-left">Name</th>
          <th className="p-3 text-left">Email</th>
          <th className="p-3 text-left">Roll No</th>
          <th className="p-3 text-left">Branch</th>
          <th className="p-3 text-left">Actions</th>
        </tr>
      </thead>
      <tbody>
        {students.map(s => (
          <tr key={s._id} className="border-b">
            <td className="p-3">{s.name}</td>
            <td className="p-3">{s.email}</td>
            <td className="p-3">{s.rollNumber}</td>
            <td className="p-3"><span className="bg-blue-100 text-blue-800 px-2 py-1 rounded">{s.branch}</span></td>
            <td className="p-3 flex gap-2">
              <button onClick={() => onEdit(s._id)} className="text-blue-500 hover:underline">Edit</button>
              <button onClick={() => onDelete(s._id)} className="text-red-500 hover:underline">Delete</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default StudentTable;
