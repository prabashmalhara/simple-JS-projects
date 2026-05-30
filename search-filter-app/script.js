let skills = [
  "HTML",
  "CSS",
  "JavaScript",
  "React",
  "Node.js",
  "Express.js",
  "MongoDB",
  "SQL",
  "Python",
  "Git",
  "GitHub",
  "Docker"
];

let searchInput = document.getElementById("searchInput");
let skillList = document.getElementById("skillList");

function renderSkills(skillArray) {
  skillList.innerHTML = "";

  if (skillArray.length === 0) {
    let li = document.createElement("li");
    li.textContent = "No results found";
    skillList.appendChild(li);
    return;
  }

  for (let skill of skillArray) {
    let li = document.createElement("li");
    li.textContent = skill;
    skillList.appendChild(li);
  }
}

searchInput.addEventListener("input", function() {
  let searchText = searchInput.value.toLowerCase();

  let filteredSkills = skills.filter(function(skill) {
    return skill.toLowerCase().includes(searchText);
  });

  renderSkills(filteredSkills);
});

renderSkills(skills);