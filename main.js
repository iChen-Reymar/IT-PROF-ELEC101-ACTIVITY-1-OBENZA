import axios from "https://cdn.jsdelivr.net/npm/axios@1.6.8/+esm";
import JSConfetti from "https://cdn.jsdelivr.net/npm/js-confetti@0.12.0/+esm";

// ====== CREATE ROOT CONTAINERS ======
const app = document.createElement('div');
app.id = 'app';
document.body.appendChild(app);

const userFormDiv = document.createElement('div');
userFormDiv.id = 'userForm';
document.body.appendChild(userFormDiv);

const usersListDiv = document.createElement('div');
usersListDiv.id = 'usersList';
document.body.appendChild(usersListDiv);

// ====== INIT CONFETTI ======
const jsConfetti = new JSConfetti();

// ====== API FETCHES ======
async function fetchMessage() {
  try {
    const response = await axios.get('http://localhost:3000/api/message');
    app.innerHTML = `<h2>${response.data.message}</h2>`;
  } catch (error) {
    app.innerHTML = `<p> Failed to fetch API</p>`;
    console.error(error);
  }
}

async function fetchStudents() {
  try {
    // your backend route is singular: /api/student
    const response = await axios.get("http://localhost:3000/api/student");
    const students = response.data;
    let studentsHtml = "<h3>Students List</h3><ul>";
    students.forEach(student => {
      studentsHtml += `
        <li>
          <strong>${student.name}</strong><br>
          🎓 ${student.course}<br>
          🧮 ${student.age} years old
        </li><br>`;
    });
    studentsHtml += "</ul>";
    app.innerHTML += studentsHtml;
  } catch (error) {
    app.innerHTML += "<h3>Error fetching students</h3>";
    console.error(error);
  }
}

async function fetchCellphones() {
  try {
    const response = await axios.get("http://localhost:3000/api/cellphone");
    const phones = response.data;
    let html = "<h3>Cellphone List</h3><ul>";
    phones.forEach(p => {
      html += `<li><strong>${p.name}</strong> — ${p.price}</li>`;
    });
    html += "</ul>";
    app.innerHTML += html;
  } catch (error) {
    app.innerHTML += "<h3>Error fetching cellphones</h3>";
    console.error(error);
  }
}

async function fetchShoesbrand() {
  try {
    const response = await axios.get("http://localhost:3000/api/shoesbrand");
    const shoes = response.data;
    let html = "<h3>Shoesbrand List</h3><ul>";
    shoes.forEach(s => {
      html += `<li><strong>${s.name}</strong> — ${s.price}</li>`;
    });
    html += "</ul>";
    app.innerHTML += html;
  } catch (error) {
    app.innerHTML += "<h3>Error fetching shoesbrand</h3>";
    console.error(error);
  }
}

async function fetchUsers() {
  try {
    // GET all users from /api/user (your server returns the user array)
    const response = await axios.get("http://localhost:3000/api/user");
    const users = response.data;
    let usersHtml = "<h3>Users List</h3><ul>";
    users.forEach(u => {
      usersHtml += `<li><strong>${u.name}</strong> - ${u.email}</li>`;
    });
    usersHtml += "</ul>";
    usersListDiv.innerHTML = usersHtml;
  } catch (error) {
    usersListDiv.innerHTML = "<h3>Error fetching users</h3>";
    console.error(error);
  }
}

// ====== USERS FORM ======
function renderUserForm() {
  userFormDiv.innerHTML = `
    <h3>Add User</h3>
    <form id="addUserForm" style="display:flex; gap:8px; flex-wrap:wrap;">
      <input type="text" id="name" placeholder="Enter name" required/>
      <input type="email" id="email" placeholder="Enter email" required/>
      <button id="addUserBtn" type="submit">Add User</button>
    </form>
    <div id="formMessage" style="text-align: center; margin-top: 20px;"></div>
  `;

  const form = document.querySelector('#addUserForm');
  const formMessage = document.querySelector('#formMessage');

  form.addEventListener('submit', async (e) => {
    e.preventDefault();

    const name = document.querySelector('#name').value.trim();
    const email = document.querySelector('#email').value.trim();

    if (!name || !email) {
      formMessage.innerHTML = `<p style="color:red;">Name and email are required</p>`;
      return;
    }

    try {
      // your backend uses POST /api/user
      const response = await axios.post("http://localhost:3000/api/user", { name, email });

      // if you followed the improved server, it returns { message, user }
      const msg = response.data.message ?? "User created.";
      formMessage.innerHTML = `<p style="color:green;">${msg}</p>`;
      form.reset();
      fetchUsers();

      // 🎉 Trigger confetti with emojis
      jsConfetti.addConfetti({
        emojis: ['🎉', '🙌', '🎊', '🥳', '🎈'],
        emojiSize: 40,
        confettiNumber: 60,
      });

    } catch (error) {
      console.error(error);
      // your older route might just echo { name, email } – handle generic failure too
      formMessage.innerHTML = `<p style="color:red;">Failed to add user</p>`;
    }
  });
}

// ====== INITIAL LOAD ======
fetchMessage();
fetchStudents();
fetchCellphones();
fetchShoesbrand();
renderUserForm();
fetchUsers();