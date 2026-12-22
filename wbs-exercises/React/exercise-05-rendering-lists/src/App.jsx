import Student from "./components/Student.jsx";
import { studentData } from "./utils.js";

const App = () => (
  <div className="font-sans antialiased text-brown-900">
    {studentData.map((student) => (
      <Student key={student.id} student={student} />
    ))}
  </div>
);

export default App;
