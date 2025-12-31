document.getElementById("submit").addEventListener("click", function (e) {
    e.preventDefault(); 

    let fname = document.getElementById("fname").value;
    let lname = document.getElementById("lname").value;
    let day = document.getElementById("day").value;
    let month = document.getElementById("month").value;
    let year = document.getElementById("year").value;
    let mobile = document.getElementById("mob").value;
    let password = document.getElementById("password").value;

    let gender = document.querySelector('input[name="gender"]:checked');
    let msg = document.getElementById("msg");

    if (
        fname === "" || lname === "" || day === "" || month === "" ||
        year === "" || mobile === "" || password === "" || !gender
    ) {
        msg.innerText = "Please fill all fields";
        msg.style.color = "red";
        return;
    }

    localStorage.setItem("fname", fname);
    localStorage.setItem("lname", lname);
    localStorage.setItem("day", day);
    localStorage.setItem("month", month);
    localStorage.setItem("year", year);
    localStorage.setItem("gender", gender.value);
    localStorage.setItem("mobile", mobile);
    localStorage.setItem("password", password);

    msg.innerText = "Account created successfully!";
    msg.style.color = "green";


    setTimeout(() => {
        window.location.href = "login.html";
    }, 1500);
});
