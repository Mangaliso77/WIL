document.addEventListener("DOMContentLoaded", function () {
  // Sidebar toggle logic (used in dashboard)
  const toggleBtn = document.getElementById("toggleSidebar");
  const sidebar = document.querySelector(".sidebar");

  if (toggleBtn && sidebar) {
    toggleBtn.addEventListener("click", () => {
      sidebar.classList.toggle("d-none");
    });
  }

  // IndexedDB setup (starter)
  let db;
  const request = indexedDB.open("CampusConnectDB", 1);

  request.onupgradeneeded = function (event) {
    db = event.target.result;
    const userStore = db.createObjectStore("users", { keyPath: "username" });
    userStore.createIndex("email", "email", { unique: true });
  };

  request.onsuccess = function (event) {
    db = event.target.result;
    console.log("IndexedDB initialized");
  };

  request.onerror = function () {
    console.error("IndexedDB failed to open");
  };
});

document.addEventListener("DOMContentLoaded", function () {
  let db;
  const request = indexedDB.open("CampusConnectDB", 1);

  request.onupgradeneeded = function (event) {
    db = event.target.result;
    const userStore = db.createObjectStore("users", { keyPath: "username" });
    userStore.createIndex("email", "email", { unique: true });
  };

  request.onsuccess = function (event) {
    db = event.target.result;
  };

  request.onerror = function () {
    console.error("IndexedDB failed to open");
  };

  // Registration logic
  const registerForm = document.getElementById("registerForm");
  if (registerForm) {
    registerForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const email = document.getElementById("email").value.trim();
      const password = document.getElementById("password").value.trim();

      const passwordRegex = /^(?=.*[A-Z])(?=.*\d).{6,}$/;
      if (!passwordRegex.test(password)) {
        alert("Password must be at least 6 characters, include a number and an uppercase letter.");
        return;
      }

      const tx = db.transaction("users", "readwrite");
      const store = tx.objectStore("users");
      const user = { username, email, password };
      const addRequest = store.add(user);

      addRequest.onsuccess = () => {
        alert("Registration successful!");
        window.location.href = "/Public/login.html";
      };

      addRequest.onerror = () => {
        alert("Username or email already exists.");
      };
    });
  }

  // Login logic
  const loginForm = document.getElementById("loginForm");
  if (loginForm) {
    loginForm.addEventListener("submit", function (e) {
      e.preventDefault();
      const username = document.getElementById("username").value.trim();
      const password = document.getElementById("password").value.trim();

      const tx = db.transaction("users", "readonly");
      const store = tx.objectStore("users");
      const getRequest = store.get(username);

      getRequest.onsuccess = () => {
        const user = getRequest.result;
        if (user && user.password === password) {
          localStorage.setItem("loggedInUser", username);
          window.location.href = "/Admin/dashboard.html";
        } else {
          alert("Invalid username or password.");
        }
      };

      getRequest.onerror = () => {
        alert("Login failed.");
      };
    });
  }
});