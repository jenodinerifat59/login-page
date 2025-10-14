let password  = document.getElementsByClassName("A")[0];
let eye = document.getElementById("eye");
let login = document.getElementById("login");

eye.addEventListener("click", function(){
    if(password.type === "password"){
        password.type = "text";
        eye.innerHTML = '<i class="fa-solid fa-eye-slash"></i>';
    } else {
        password.type = "password";
        eye.innerHTML = '<i class="fa-solid fa-eye"></i>';
    }
});
login.addEventListener("click", function(){
    document.body.innerHTML = "Loading...";
});
