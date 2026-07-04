import { useContext } from "react";
import { StudentContext } from "../Context/StudentContext";

const StudentList = () => {
  const { addFavourite } = useContext(StudentContext);

  const students = [
    { id: 101, name: "Hariharan" },
    { id: 102, name: "Rahul" },
    { id: 103, name: "Priya" },
    { id: 104, name: "Anitha" },
    { id: 105, name: "Karthik" },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Student List</h1>

      <div className="grid md:grid-cols-2 gap-4">
        {students.map((student) => (
          <div key={student.id} className="bg-white p-5 rounded-lg shadow">
            <h2 className="text-xl font-semibold">
              {student.name}
            </h2>

            <p>ID: {student.id}</p>

            <button onClick={() => addFavourite(student)} className="mt-3 bg-blue-500 text-white px-4 py-2 rounded">Add to Favourite</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default StudentList;