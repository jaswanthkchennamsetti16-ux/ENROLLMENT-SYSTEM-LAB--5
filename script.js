// (a) Task 1: array of objects
const enrollments = [
  { studentName: "Arun",  rollNumber: "101", courseName: "JavaScript", department: "CSE", status: "Enrolled" },
  { studentName: "Priya", rollNumber: "102", courseName: "React JS",   department: "CSE", status: "Enrolled" },
  { studentName: "Kumar", rollNumber: "103", courseName: "JavaScript", department: "CSE", status: "Pending"  },
  { studentName: "Divya", rollNumber: "104", courseName: "Python",     department: "IT",  status: "Enrolled" },
  { studentName: "Ravi",  rollNumber: "105", courseName: "Python",     department: "IT",  status: "Enrolled" }
];

// (b) Task 2: filter() - students in a department
function getStudentsByDepartment(dept) {
  return enrollments.filter(e => e.department === dept);
}

// (b) Task 3: map() - student names in a course (within the selected department)
function getStudentNamesByCourse(list, course) {
  return list
    .filter(e => e.courseName === course)
    .map(e => e.studentName);
}

// (b) Task 4: reduce() - count of Enrolled students in a course
function countEnrolledInCourse(list, course) {
  return list.reduce((count, e) => {
    return e.courseName === course && e.status === "Enrolled" ? count + 1 : count;
  }, 0);
}

// (c) Task 5: dynamic display
const deptSelect   = document.getElementById("deptSelect");
const courseSelect = document.getElementById("courseSelect");
const recordsBody  = document.getElementById("recordsBody");
const summary      = document.getElementById("summary");

// Unique values for dropdowns
const departments = [...new Set(enrollments.map(e => e.department))];

function fillSelect(select, values) {
  select.innerHTML = values.map(v => `<option value="${v}">${v}</option>`).join("");
}

function updateCourses() {
  const deptStudents = getStudentsByDepartment(deptSelect.value);
  const courses = [...new Set(deptStudents.map(e => e.courseName))];
  fillSelect(courseSelect, courses);
}

function render() {
  const dept = deptSelect.value;
  const course = courseSelect.value;
  const deptStudents = getStudentsByDepartment(dept);

  // Table of filtered records
  recordsBody.innerHTML = deptStudents.map(e => `
    <tr>
      <td>${e.studentName}</td>
      <td>${e.rollNumber}</td>
      <td>${e.courseName}</td>
      <td>${e.department}</td>
      <td class="status-${e.status}">${e.status}</td>
    </tr>`).join("");

  // Summary lines
  const allNames    = deptStudents.map(e => e.studentName);
  const courseNames = getStudentNamesByCourse(deptStudents, course);
  const total       = countEnrolledInCourse(deptStudents, course);

  summary.innerHTML = `
    <li>Selected Department: ${dept}</li>
    <li>Students: ${allNames.join(", ")}</li>
    <li>${course} Students: ${courseNames.join(", ")}</li>
    <li>Total Enrolled in ${course}: ${total}</li>`;
}

deptSelect.addEventListener("change", () => { updateCourses(); render(); });
courseSelect.addEventListener("change", render);

// Initial load
fillSelect(deptSelect, departments);
updateCourses();
render();
