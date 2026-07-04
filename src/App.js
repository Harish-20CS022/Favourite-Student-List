import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import StudentList from "./pages/StudentList";
import FavouriteStudents from "./pages/FavouriteStudents";
import { StudentProvider } from "./Context/StudentContext";

function App() {
  return (
    <StudentProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-gray-100">
          <nav className="bg-slate-800 p-4 flex justify-center gap-6">
            <Link to="/" className="text-white font-semibold">
              Student List
            </Link>

            <Link to="/favourites" className="text-white font-semibold">
              Favourite Students
            </Link>
          </nav>

          <Routes>
            <Route path="/" element={<StudentList />} />
            <Route path="/favourites" element={<FavouriteStudents />}/>
          </Routes>
        </div>
      </BrowserRouter>
    </StudentProvider>
  );
}

export default App;