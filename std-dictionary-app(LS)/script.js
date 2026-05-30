let studentForm = document.getElementById("studentForm");
let nameInput = document.getElementById("nameInput");
let emailInput = document.getElementById("emailInput");
let courseInput = document.getElementById("courseInput");
let searchInput = document.getElementById("searchInput");
let message = document.getElementById("message");
let studentList = document.getElementById("studentList");

let students = JSON.parse(localStorage.getItem("students")) || [];

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}

function renderStudents(studentArray) {
  studentList.innerHTML = "";

  if (studentArray.length === 0) {
    studentList.innerHTML = "<p>No students found.</p>";
    return;
  }

  for (let i = 0; i < studentArray.length; i++) {
    let student = studentArray[i];

    let card = document.createElement("div");
    card.classList.add("student-card");

    card.innerHTML = `
      <h3>${student.name}</h3>
      <p><strong>Email:</strong> ${student.email}</p>
      <p><strong>Course:</strong> ${student.course}</p>
      <button class="delete-btn">Delete</button>
    `;

    let deleteBtn = card.querySelector(".delete-btn");

    deleteBtn.addEventListener("click", function() {
      let realIndex = students.findIndex(function(item) {
        return item.id === student.id;
      });

      students.splice(realIndex, 1);
      saveStudents();
      filterStudents();
    });

    studentList.appendChild(card);
  }
}

function filterStudents() {
  let searchText = searchInput.value.toLowerCase();

  let filteredStudents = students.filter(function(student) {
    return (
      student.name.toLowerCase().includes(searchText) ||
      student.email.toLowerCase().includes(searchText) ||
      student.course.toLowerCase().includes(searchText)
    );
  });

  renderStudents(filteredStudents);
}

studentForm.addEventListener("submit", function(event) {
  event.preventDefault();

  let name = nameInput.value.trim();
  let email = emailInput.value.trim();
  let course = courseInput.value.trim();

  message.textContent = "";

  if (name === "" || email === "" || course === "") {
    message.textContent = "Please fill all fields.";
    return;
  }

  if (!email.includes("@")) {
    message.textContent = "Please enter a valid email.";
    return;
  }

  let newStudent = {
    id: Date.now(),
    name: name,
    email: email,
    course: course
  };

  students.push(newStudent);
  saveStudents();
  filterStudents();

  studentForm.reset();
});

searchInput.addEventListener("input", filterStudents);

renderStudents(students);