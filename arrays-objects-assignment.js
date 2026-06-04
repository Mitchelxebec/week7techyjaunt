// Week 7: JavaScript Fundamentals Part 2
// Arrays, Objects, Higher-Order Methods, and Callbacks

// ============================================================
// QUESTION 1: Create Student Objects
// An array of 5 student objects, each with id, name, age, and grades
// ============================================================

const students = [
  { id: 1, name: 'Alice Johnson', age: 20, grades: [85, 92, 78] },
  { id: 2, name: 'Brian Smith',   age: 22, grades: [55, 60, 48] },
  { id: 3, name: 'Clara Davis',   age: 21, grades: [90, 95, 88] },
  { id: 4, name: 'David Lee',     age: 23, grades: [72, 68, 75] },
  { id: 5, name: 'Eva Martinez',  age: 20, grades: [40, 35, 50] },
];

console.log('--- Question 1: Students ---');
console.log(students);

// ============================================================
// QUESTION 2: Calculate Averages
// calculateAverage: takes a grades array, returns the average rounded to 2 decimal places
// Then use map() to add an `average` property to each student (without mutating originals)
// ============================================================

function calculateAverage(grades) {
  const total = grades.reduce((sum, grade) => sum + grade, 0);
  return Math.round((total / grades.length) * 100) / 100;
}

const studentsWithAverage = students.map(student => ({
  ...student,
  average: calculateAverage(student.grades),
}));

console.log('\n--- Question 2: Students with Averages ---');
console.log(studentsWithAverage);

// ============================================================
// QUESTION 3: Filter Passing Students
// getPassingStudents: returns only students whose average is >= 60
// ============================================================

function getPassingStudents(studentsArr) {
  return studentsArr.filter(student => student.average >= 60);
}

const passing = getPassingStudents(studentsWithAverage);

console.log('\n--- Question 3: Passing Students (average >= 60) ---');
console.log(passing);

// ============================================================
// QUESTION 4: Functions & Callbacks
// processStudents: applies a callback to each student and returns the resulting array
// addLetterGrade: callback that adds a `letterGrade` property based on average
// addStatus: callback that adds a `status` property ("Pass" or "Fail")
// ============================================================

function processStudents(studentsArr, callback) {
  return studentsArr.map(student => callback(student));
}

function addLetterGrade(student) {
  let letterGrade;

  if (student.average >= 90) {
    letterGrade = 'A';
  } else if (student.average >= 80) {
    letterGrade = 'B';
  } else if (student.average >= 70) {
    letterGrade = 'C';
  } else if (student.average >= 60) {
    letterGrade = 'D';
  } else {
    letterGrade = 'F';
  }

  // Return a new object so the original is not mutated
  return { ...student, letterGrade };
}

function addStatus(student) {
  const status = student.average >= 60 ? 'Pass' : 'Fail';
  return { ...student, status };
}

const studentsWithGrades = processStudents(studentsWithAverage, addLetterGrade);
console.log('\n--- Question 4a: Students with Letter Grades ---');
console.log(studentsWithGrades);

const studentsWithStatus = processStudents(studentsWithAverage, addStatus);
console.log('\n--- Question 4b: Students with Pass/Fail Status ---');
console.log(studentsWithStatus);

// ============================================================
// QUESTION 5: Find Student by ID
// findStudentById: returns the student with the matching id, or null if not found
// ============================================================

function findStudentById(studentsArr, id) {
  return studentsArr.find(student => student.id === id) ?? null;
}

console.log('\n--- Question 5: Find Student by ID ---');
console.log('Find id 3:', findStudentById(students, 3));
console.log('Find id 99 (not found):', findStudentById(students, 99));
