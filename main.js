function checkLogin() {
    let login = document.getElementById("login").value;
    let password = document.getElementById("password").value;
    let massage = document.getElementById("massage");

    if (login === "" || password === "") {
        massage.textContent = "Barcha maydonlarni to'ldiring"
        massage.style.color = "red";
    } else if (login === "Admin" && password === "12345678") {
        massage.textContent = "Xush kelibsiz Admin";
        massage.style.color = "green";
    } else {
        massage.textContent = "Login yoki parol noto'g'ri"
        massage.style.color = "red";

    }
}