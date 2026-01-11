// Register User
function register() {
    const name = document.getElementById("regName").value;
    const email = document.getElementById("regEmail").value;
    const password = document.getElementById("regPassword").value;

    if (!name || !email || !password) {
        alert("All fields are required!");
        return;
    }

    const user = {
        name,
        email,
        password
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Registration Successful!");
    window.location.href = "index.html";
}

// Login User
function login() {
    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    const storedUser = JSON.parse(localStorage.getItem("user"));

    if (!storedUser || email !== storedUser.email || password !== storedUser.password) {
        alert("Invalid Credentials!");
        return;
    }

    localStorage.setItem("isLoggedIn", "true");
    window.location.href = "dashboard.html";
}

// Check Authentication
function checkAuth() {
    if (localStorage.getItem("isLoggedIn") !== "true") {
        window.location.href = "index.html";
    } else {
        const user = JSON.parse(localStorage.getItem("user"));
        document.getElementById("userName").innerText =
            "Hello, " + user.name + " 👋";
    }
}

// Logout
function logout() {
    localStorage.removeItem("isLoggedIn");
    window.location.href = "index.html";
}
