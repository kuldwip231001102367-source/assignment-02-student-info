function StudentCard({ student }) {
  return (
    <div className="student-card">
      <img src={student.photo} alt={student.name} />

      <h3>{student.name}</h3>

      <p>Roll: {student.roll}</p>
      <p>Department: {student.department}</p>
      <p>Semester: {student.semester}</p>

      <div className="cgpa">
        CGPA: {student.cgpa}
      </div>
    </div>
  );
}

export default StudentCard;