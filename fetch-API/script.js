let loadBtn = document.getElementById("loadBtn");
let message = document.getElementById("message");
let userList = document.getElementById("userList");

async function loadUsers() {
  message.textContent = "Loading users...";
  userList.innerHTML = "";

  try {
    let response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    let users = await response.json();

    message.textContent = "";

    for (let user of users) {
      let card = document.createElement("div");
      card.classList.add("user-card");

      card.innerHTML = `
        <h3>${user.name}</h3>
        <p><strong>Email:</strong> ${user.email}</p>
        <p><strong>City:</strong> ${user.address.city}</p>
        <p><strong>Company:</strong> ${user.company.name}</p>
      `;

      userList.appendChild(card);
    }
  } catch (error) {
    message.textContent = "Something went wrong. Please try again.";
    console.log(error);
  }
}

loadBtn.addEventListener("click", loadUsers);