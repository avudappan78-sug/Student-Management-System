
let students = JSON.parse(localStorage.getItem("students")) || [];
let editingId = null;

function saveData() {
  localStorage.setItem("students", JSON.stringify(students));
}

function displayStudents() {
  const list = document.getElementById("studentList");
  const search = document.getElementById("search").value.toLowerCase();
  const courseFilter = document.getElementById("filterCourse").value;

  list.innerHTML = "";

  const filtered = students.filter(student =>
    student.name.toLowerCase().includes(search) &&
    (!courseFilter || student.course === courseFilter)
  );

  document.getElementById("totalStudents").textContent = students.length;
  document.getElementById("emptyMessage").style.display =
    filtered.length ? "none" : "block";

  filtered.forEach(student => {
    const row = document.createElement("tr");

    [student.name, student.course, student.year + " Year"].forEach(value => {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    const actions = document.createElement("td");

    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.className = "edit-btn";
    editButton.onclick = () => editStudent(student.id);

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";
    deleteButton.onclick = () => deleteStudent(student.id);

    actions.append(editButton, deleteButton);
    row.appendChild(actions);
    list.appendChild(row);
  });

  updateCourseFilter();
}

function updateCourseFilter() {
  const filter = document.getElementById("filterCourse");
  const selected = filter.value;
  const courses = [...new Set(students.map(s => s.course))];

  filter.innerHTML = '<option value="">All Courses</option>';

  courses.forEach(course => {
    const option = document.createElement("option");
    option.value = course;
    option.textContent = course;
    filter.appendChild(option);
  });

  filter.value = courses.includes(selected) ? selected : "";
}

document.getElementById("studentForm").addEventListener("submit", function(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const course = document.getElementById("course").value.trim();
  const year = document.getElementById("year").value;

  if (!name || !course || !year) {
    alert("Please fill all student details!");
    return;
  }

  if (editingId !== null) {
    const student = students.find(s => s.id === editingId);
    student.name = name;
    student.course = course;
    student.year = year;
    editingId = null;
    document.getElementById("submitBtn").textContent = "Add Student";
  } else {
    students.push({
      id: Date.now(),
      name: name,
      course: course,
      year: year
    });
  }

  saveData();
  this.reset();
  displayStudents();
});

function editStudent(id) {
  const student = students.find(s => s.id === id);

  document.getElementById("name").value = student.name;
  document.getElementById("course").value = student.course;
  document.getElementById("year").value = student.year;

  editingId = id;
  document.getElementById("submitBtn").textContent = "Update Student";
  document.querySelector(".card").scrollIntoView({ behavior: "smooth" });
}

function deleteStudent(id) {
  if (confirm("Are you sure you want to delete this student?")) {
    students = students.filter(s => s.id !== id);
    saveData();
    displayStudents();
  }
}

document.getElementById("search").addEventListener("input", displayStudents);
document.getElementById("filterCourse").addEventListener("change", displayStudents);

displayStudents();
