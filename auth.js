// auth.js

// LOGIN
function login() {
    const email = document.getElementById("email").value.trim();
    const pass  = document.getElementById("password").value.trim();

    if (!email || !pass) {
        alert("Enter email & password");
        return;
    }

    auth.signInWithEmailAndPassword(email, pass)
        .then(() => {
            window.location.href = "dashboard.html";
        })
        .catch(err => alert(err.message));
}

// SIGNUP
function signup() {
    const email = document.getElementById("email").value.trim();
    const pass  = document.getElementById("password").value.trim();

    if (!email || !pass) {
        alert("Enter email & password");
        return;
    }

    auth.createUserWithEmailAndPassword(email, pass)
        .then(() => {
            alert("Signup successful! Please login.");
        })
        .catch(err => alert(err.message));
}

// LOGOUT (used in dashboard & admin)
function logout() {
    auth.signOut()
        .then(() => {
            localStorage.removeItem("isAdmin");
            window.location.href = "index.html";
        })
        .catch(err => alert(err.message));
}

// ADMIN PIN LOGIN
function goAdmin() {
    const pin = prompt("Enter Admin PIN:");

    if (pin === "1234") {
        localStorage.setItem("isAdmin", "true");
        window.location.href = "admin.html";
    } else {
        alert("Incorrect PIN!");
    }
}