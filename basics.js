// -----------------------------------------
// 📘 JAVASCRIPT BASICS — COMPLETE EXAMPLE
// -----------------------------------------

// 👉 1. VARIABLES & DATA TYPES
let studentName = "Reshma";     // String
const studentAge = 21;          // Number
let isEnrolled = true;          // Boolean
let marks = [85, 90, 78, 88];   // Array
let address = null;             // Null
let extra;                      // Undefined

console.log("Student Name:", studentName);
console.log("Data Types:", typeof studentName, typeof studentAge, typeof isEnrolled);

// 👉 2. OPERATORS
let totalMarks = marks[0] + marks[1] + marks[2] + marks[3]; // Arithmetic
let average = totalMarks / marks.length;                    // Division operator
console.log("Average Marks:", average);

let result = average >= 85 ? "Excellent" : "Good"; // Ternary Operator (Conditional)
console.log("Performance:", result);

// 👉 3. CONDITIONAL STATEMENTS
if (average >= 90) {
  console.log("Grade: A+");
} else if (average >= 80) {
  console.log("Grade: A");
} else if (average >= 70) {
  console.log("Grade: B");
} else {
  console.log("Grade: C");
}

// 👉 4. LOOPS (For, While, For..of)
console.log("\nMarks List:");
for (let i = 0; i < marks.length; i++) {
  console.log(`Subject ${i + 1}: ${marks[i]}`);
}

console.log("\nUsing while loop:");
let i = 0;
while (i < marks.length) {
  console.log(`Mark ${i + 1}: ${marks[i]}`);
  i++;
}

console.log("\nUsing for..of:");
for (let mark of marks) {
  console.log("Score:", mark);
}

// 👉 5. FUNCTIONS
function calculateGrade(avg) {
  if (avg >= 90) return "A+";
  else if (avg >= 80) return "A";
  else if (avg >= 70) return "B";
  else return "C";
}

console.log("\nCalculated Grade:", calculateGrade(average));

// 👉 6. ARRAYS & OBJECTS
let student = {
  name: studentName,
  age: studentAge,
  enrolled: isEnrolled,
  marks: marks,
  average: average,
  grade: calculateGrade(average)
};

// 👉 7. ACCESSING VALUES
console.log("\nStudent Details Object:");
console.log("Name:", student.name);
console.log("Average Marks:", student["average"]);
console.log("Grade:", student.grade);

// 👉 8. TYPE CONVERSION
let ageString = String(studentAge);
let enrolledNumber = Number(isEnrolled);
console.log("\nType Conversion:");
console.log("Age as string:", ageString, "| Type:", typeof ageString);
console.log("Enrolled as number:", enrolledNumber, "| Type:", typeof enrolledNumber);

// 👉 9. CONTROL FLOW STATEMENTS (break & continue)
console.log("\nChecking marks with break/continue:");
for (let score of marks) {
  if (score < 80) {
    console.log("Found a low score, stopping check!");
    break;
  }
  if (score === 90) {
    console.log("Skipping 90 (already perfect!)");
    continue;
  }
  console.log("Valid Score:", score);
}

// 👉 10. FINAL OUTPUT
console.log("\n🎓 Final Student Report:");
console.log(student);
