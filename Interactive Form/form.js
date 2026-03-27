document.getElementById("myForm").addEventListener("submit", function(event){

event.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;

let message = document.getElementById("message");

if(name === "" || email === "" || password === ""){
    message.textContent = "Please fill all fields";
    message.className = "error";
}
else{
    message.textContent = "Form submitted successfully!";
    message.className = "success";
}

});