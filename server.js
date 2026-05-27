// ======================================
// IMPORT EXPRESS
// ======================================

const express = require("express");


// ======================================
// CREATE EXPRESS APP
// ======================================

const app = express();


// ======================================
// PORT NUMBER
// ======================================

const PORT = 3000;


// ======================================
// MIDDLEWARE
// ======================================

// Allows server to read JSON data
app.use(express.json());

app.use(express.static("public"));
// ======================================
// DUMMY DATABASE
// ======================================

let students = [
  {
    id: 1,
    name: "Ansh",
    course: "CSE"
  },
  {
    id: 2,
    name: "Rahul",
    course: "IT"
  }
];


// ======================================
// GET ALL STUDENTS
// ======================================

app.get("/students", (req, res) => {

  res.json(students);

});


// ======================================
// GET SINGLE STUDENT
// ======================================

app.get("/students/:id", (req, res) => {

  // Get ID from URL
  const id = parseInt(req.params.id);

  // Find student
  const student = students.find(
    s => s.id === id
  );

  // If student not found
  if (!student) {

    return res.status(404).json({
      message: "Student not found"
    });

  }

  // Send student data
  res.json(student);

});


// ======================================
// ADD NEW STUDENT
// ======================================

app.post("/students", (req, res) => {

  // Get data from request body
  const { name, course } = req.body;

  // Validation
  if (!name || !course) {

    return res.status(400).json({
      message: "Please provide name and course"
    });

  }

  // Create new student object
  const newStudent = {
    id: students.length + 1,
    name,
    course
  };

  // Add to array
  students.push(newStudent);

  // Send response
  res.status(201).json({
    message: "Student added successfully",
    student: newStudent
  });

});


// ======================================
// UPDATE STUDENT
// ======================================

app.put("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  const { name, course } = req.body;

  // Find student index
  const studentIndex = students.findIndex(
    s => s.id === id
  );

  // Student not found
  if (studentIndex === -1) {

    return res.status(404).json({
      message: "Student not found"
    });

  }

  // Update student data
  students[studentIndex] = {
    id,
    name,
    course
  };

  // Send response
  res.json({
    message: "Student updated successfully",
    student: students[studentIndex]
  });

});


// ======================================
// DELETE STUDENT
// ======================================

app.delete("/students/:id", (req, res) => {

  const id = parseInt(req.params.id);

  // Find student
  const student = students.find(
    s => s.id === id
  );

  // Student not found
  if (!student) {

    return res.status(404).json({
      message: "Student not found"
    });

  }

  // Remove student
  students = students.filter(
    s => s.id !== id
  );

  // Send response
  res.json({
    message: "Student deleted successfully"
  });

});


// ======================================
// START SERVER
// ======================================

app.listen(PORT, () => {

  console.log(`Server running on port ${PORT}`);

});