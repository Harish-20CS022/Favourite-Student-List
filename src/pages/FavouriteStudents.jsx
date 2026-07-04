import { useContext } from "react";
import { StudentContext } from "../Context/StudentContext";

const FavouriteStudents = () => {
  const { favourites, removeFavourite } = useContext(StudentContext);

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6"> Favourite Students </h1>

      {favourites.length === 0 ? (
        <p className="text-center text-gray-500">
          No favourite students added yet
        </p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {favourites.map((student) => (
            <div key={student.id} className="bg-white p-5 rounded-lg shadow">
              <h2 className="text-xl font-semibold">
                {student.name}
              </h2>

              <p>ID: {student.id}</p>

              <button onClick={() => removeFavourite(student.id)} className="mt-3 bg-red-500 text-white px-4 py-2 rounded">Remove</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default FavouriteStudents;