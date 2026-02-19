
function Loginbutton(){
  document.getElementById("login-page").classList.remove("hidden");
  document.getElementById("signup-page").classList.add("hidden");

  document.querySelectorAll(".tab")[0].classList.add("active");
  document.querySelectorAll(".tab")[1].classList.remove("active");
}
function Signupbutton(){
  document.getElementById("signup-page").classList.remove("hidden");
  document.getElementById("login-page").classList.add("hidden");

  document.querySelectorAll(".tab")[1].classList.add("active");
  document.querySelectorAll(".tab")[0].classList.remove("active");
}
function toglepwd(){
  let field=document.getElementById("logindata");
  field.type=field.type === "password" ? "text" : "password";
}
function changelogin(mode){
  let btns = document.querySelectorAll("#login-page .change-btn");
  btns.forEach(b=>b.classList.remove("active"));

  if(mode==="password"){
    btns[0].classList.add("active");
    document.getElementById("logindata").placeholder="Password *";
    document.getElementById("logindata").type="password";
  }else{
    btns[1].classList.add("active");
    document.getElementById("logindata").placeholder="Enter OTP";
    document.getElementById("logindata").type="text";
  }
}
function changeSignup(mode){
  let btns=document.querySelectorAll("#signup-page .change-btn");
  btns.forEach(b=>b.classList.remove("active"));

  if(mode==="otp"){
    btns[0].classList.add("active");
    document.getElementById("signupdata").placeholder="OTP *";
    document.getElementById("signupdata").type="text";
  }else{
    btns[1].classList.add("active");
    document.getElementById("signupdata").placeholder="Create Password";
    document.getElementById("signupdata").type="password";
  }
}
function validatelogin(){
  let email = document.getElementById("loginEmail").value.trim();
  let error = document.getElementById("loginEmailError");

  if(email === ""){
    error.innerText = "This field is required.";
  } else {
    error.innerText = "";
  }
}

function validatesignup(){
  let email = document.getElementById("signupEmail").value.trim();
  let error = document.getElementById("signupEmailError");

  if(email === ""){
    error.innerText = "This field is required.";
  } else {
    error.innerText = "";
  }
}


