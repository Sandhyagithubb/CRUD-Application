const userForm = document.getElementById("userForm");
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const ageInput = document.getElementById("age");
const userIdInput = document.getElementById("userId");
const userTableBody = document.getElementById("userTableBody");
const noData = document.getElementById("noData");
const searchInput = document.getElementById("search");

let users = JSON.parse(localStorage.getItem("users")) || [];

function saveUsers() {
  localStorage.setItem("users", JSON.stringify(users));
}

function renderUsers(filter = "") {
  userTableBody.innerHTML = "";
  let filteredUsers = users.filter(u =>
    u.name.toLowerCase().includes(filter.toLowerCase()) ||
    u.email.toLowerCase().includes(filter.toLowerCase())
  );

  if (filteredUsers.length === 0) {
    noData.style.display = "block";
    return;
  } else {
    noData.style.display = "none";
  }

  filteredUsers.forEach((user, index) => {
    const row = `<tr>
        <td>${index + 1}</td>
        <td>${user.name}</td>
        <td>${user.email}</td>
        <td>${user.age}</td>
        <td>
          <button class="btn btn-sm btn-outline-primary me-2" onclick="editUser(${user.id})">Edit</button>
          <button class="btn btn-sm btn-outline-danger" onclick="deleteUser(${user.id})">Delete</button>
        </td>
      </tr>`;
    userTableBody.innerHTML += row;
  });
}

userForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = nameInput.value.trim();
  const email = emailInput.value.trim();
  const age = parseInt(ageInput.value.trim());
  const userId = userIdInput.value;

  if (!name || !email || !age) {
    alert("Please fill all fields.");
    return;
  }

  if (userId) {
    const index = users.findIndex(u => u.id === parseInt(userId));
    users[index] = { id: parseInt(userId), name, email, age };
    alert("User updated successfully!");
  } else {
    const newUser = { id: Date.now(), name, email, age };
    users.push(newUser);
    alert("User added successfully!");
  }

  saveUsers();
  renderUsers();
  userForm.reset();
  userIdInput.value = "";
});

function editUser(id) {
  const user = users.find(u => u.id === id);
  if (!user) return;
  userIdInput.value = user.id;
  nameInput.value = user.name;
  emailInput.value = user.email;
  ageInput.value = user.age;
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function deleteUser(id) {
  if (confirm("Are you sure you want to delete this user?")) {
    users = users.filter(u => u.id !== id);
    saveUsers();
    renderUsers();
  }
}

searchInput.addEventListener("input", (e) => renderUsers(e.target.value));

renderUsers();