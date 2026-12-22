export const Grade = ({ gpa }) => {
  /*   const gpa = 3.5; // Example GPA value */

  let grade;
  if (gpa >= 97) {
    grade = "A+";
  } else if (gpa >= 93) {
    grade = "A";
  } else if (gpa >= 90) {
    grade = "A-";
  } else if (gpa >= 87) {
    grade = "B+";
  } else if (gpa >= 83) {
    grade = "B";
  } else if (gpa >= 80) {
    grade = "B-";
  } else if (gpa >= 77) {
    grade = "C+";
  } else if (gpa >= 73) {
    grade = "C";
  } else if (gpa >= 70) {
    grade = "C-";
  } else if (gpa >= 67) {
    grade = "D+";
  } else if (gpa >= 63) {
    grade = "D";
  } else if (gpa >= 60) {
    grade = "D-";
  } else {
    grade = "F";
  }

  return (
    <div className="gpa-container">
      <h2>Grade: {grade}</h2>
    </div>
  );
};

export default Grade;
