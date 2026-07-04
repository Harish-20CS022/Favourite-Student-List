import { createContext, useState } from "react";

const StudentContext = createContext();

function StudentProvider({ children }) {
  const [favourites, setFavourites] = useState([]);

  function addFavourite(student) {
    const exists = favourites.find(function (item) {
      return item.id === student.id;
    });

    if (!exists) {
      setFavourites([...favourites, student]);
    }
  }

  function removeFavourite(id) {
    setFavourites(
      favourites.filter(function (student) {
        return student.id !== id;
      })
    );
  }

  return (
    <StudentContext.Provider
      value={{
        favourites,
        addFavourite,
        removeFavourite,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export { StudentContext, StudentProvider };