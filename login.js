// ---------- LOGIN ----------

  function login() {
     let email = document.querySelector("#liEmail").value.trim();
     let password = document.querySelector("#liPass").value.trim();

    let users = JSON.parse(localStorage.getItem("userData")) || [];

    let found = users.find(u => u.email === email && u.pass === password);

    if (!found) {
      alert("Invalid Email or Password");
      return;
    } else{
        alert("Login Successful!");
     }
}