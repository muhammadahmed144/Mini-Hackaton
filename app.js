    let FullName = document.querySelector("#suName");
    let Email = document.querySelector("#suEmail");
    let Password = document.querySelector("#suPass");
  // ---------- SIGNUP ----------
  function signup() {
    if(!FullName.value || !Email.value || !Password.value) {
      alert("Please fill all fields");
      return;
    }
    if(Password<8){
      alert("Please fill 8 character required")
      return
    }

    let user = { FullName, Email, Password };

    let users = JSON.parse(localStorage.getItem("userData")) || [];
    users.push(user);

    localStorage.setItem("userData", JSON.stringify(users));

    alert("Signup Successful!");
    window.location.href = ("login.html");
  }
