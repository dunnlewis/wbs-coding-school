import Student from "./components/Student.jsx";
import { studentData } from "./utils.js";

const App = () => (
  <div className="font-sans antialiased text-brown-900">
    <Student studentData={studentData} />
  </div>
);

export default App;
