let firstN = document.getElementById("firstName");
let lastN = document.getElementById("LastName");
let Email = document.getElementById("Email");
let password = document.getElementById("password");
let btn= document.getElementById("btnSubmit");
let paraError=document.getElementById("paraError");
btn.onclick = function () {
   console.log("hii");
    if(firstN.value.trim()=== "") {
        paraError.textContent = "First name must not be empty";
    }else if(lastN.value.trim()=== ""){
        paraError.textContent = "last name must not be empty ";
    }else if(Email.value.trim()=== ""){
        paraError.textContent = "Email must not be empty ";
     } else if(password.value.trim()=== ""){
        paraError.textContent = "password must not be empty ";
     }else if(!Email.value.endsWith("gmail.com")){
        paraError.textContent="Email must end with @gmail.com";
     }else if(password.value.trim().length < 8) {
        paraError.textContent = "password must be of length 8";
     }else{
       paraError.textContent ="";
       alert("Registration successfull")
     }
        
};