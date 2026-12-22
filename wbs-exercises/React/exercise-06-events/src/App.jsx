import Student from "./components/Student.jsx";
import { studentData } from "./utils.js";
import Survey from "./components/Survey.jsx";
import { useState } from "react";

const App = () => {
  const [count, setCount] = useState(0);
  console.log(count);
  /*  setCount(count + 1); */
  return (
    <div className="font-sans antialiased text-brown-900">
      {/*   <Student studentData={studentData} /> */}
      <Survey />
    </div>
  );
};

export default App;
