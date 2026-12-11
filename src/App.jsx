import { useState } from "react";
import Header from "./components/Header";
import Footer from "./components/Footer";
import StudentList from "./components/StudentList";
import "./App.css";

const studentData = [
  {
    name: "Rahul Sharma",
    roll: "101",
    department: "Computer Science",
    semester: "4th",
    cgpa: 9.2,
    photo: "https://i.pravatar.cc/150?img=12"
  },
  {
    name: "Priya Das",
    roll: "102",
    department: "Computer Science",
    semester: "4th",
    cgpa: 8.7,
    photo: "https://i.pravatar.cc/150?img=47"
  },
  {
    name: "Amit Roy",
    roll: "103",
    department: "Information Technology",
    semester: "4th",
    cgpa: 8.1,
    photo: "https://i.pravatar.cc/150?img=13"
  },
  {
    name: "Sneha Paul",
    roll: "104",
    department: "Computer Science",
    semester: "4th",
    cgpa: 9.5,
    photo: "https://i.pravatar.cc/150?img=44"
  }
];

function App() {
  const [students, setStudents] = useState(studentData);

  const sortStudents = (order) => {
    const sorted = [...students].sort((a, b) =>
      order === "high"
        ? b.cgpa - a.cgpa
        : a.cgpa - b.cgpa
    );

    setStudents(sorted);
  };

  return (
    <>
      <Header />

      <main className="container">
        <h1>Our Students</h1>
        <p>Manage and explore student information.</p>

        <select onChange={(e) => sortStudents(e.target.value)}>
          <option value="">Sort by CGPA</option>
          <option value="high">Highest to Lowest</option>
          <option value="low">Lowest to Highest</option>
        </select>

        <StudentList students={students} />
      </main>

      <Footer />
    </>
  );
}

export default App;