document.getElementById("login").addEventListener("click", function (e) {
    e.preventDefault();

    let loginUser = document.getElementById("loginUser").value;
    let loginPass = document.getElementById("loginPass").value;

    // Get stored values
    let storedMobile = localStorage.getItem("mobile");
    let storedPassword = localStorage.getItem("password");

    if (storedMobile === null || storedPassword === null) {
        alert("No account found. Please sign up first.");
        return;
    }

    // Match credentials
    if (loginUser === storedMobile && loginPass === storedPassword) {
        alert("Login successful!");
        // window.location.href = "dashboard.html";
    } else {
        alert("Invalid username or password");
    }
});
