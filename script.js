// Handle panel switch animation
const signUpButton = document.getElementById('signUp');
const signInButton = document.getElementById('signIn');
const container = document.getElementById('container');

signUpButton.addEventListener('click', () => {
  container.classList.add('right-panel-active');
});

signInButton.addEventListener('click', () => {
  container.classList.remove('right-panel-active');
});

// Simple demo login system
const loginForm = document.getElementById('loginForm');
const signupForm = document.getElementById('signupForm');

let users = JSON.parse(localStorage.getItem('school_users')) || {};

signupForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('signupName').value;
  const email = document.getElementById('signupEmail').value;
  const password = document.getElementById('signupPassword').value;
  const role = document.getElementById('signupRole').value;

  if (users[email]) {
    alert('User already exists!');
    return;
  }

  users[email] = { name, password, role };
  localStorage.setItem('school_users', JSON.stringify(users));
  alert('Account created! Please sign in.');
  container.classList.remove('right-panel-active');
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const email = document.getElementById('loginEmail').value;
  const password = document.getElementById('loginPassword').value;

  if (!users[email]) {
    alert('User not found!');
    return;
  }

  if (users[email].password !== password) {
    alert('Wrong password!');
    return;
  }

  const role = users[email].role;
  alert(`Welcome ${users[email].name}! Logged in as ${role}.`);

  // redirect simulation
  if (role === 'admin') {
    window.location.href = 'admin.html'; // you’ll create this later
  } else {
    window.location.href = 'student.html';
  }
});
