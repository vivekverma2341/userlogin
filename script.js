let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");


const userAccount = {
    email: "vivekverma2341@gmail.com",
    password: "vivek@03"
};



form.addEventListener("submit", function (dets) {
    dets.preventDefault();

    document.querySelector("#emailError").textContent = "";
    document.querySelector("#passwordError").textContent = "";
    document.querySelector("#resultMessage").textContent = "";

     if(email.value === userAccount.email && password.value === userAccount.password){
        
        window.location.href = "welcome.html";  
    } 
    else {
        resultMessage.style.color = "red";
        resultMessage.textContent = "Incorrect email or password!";
    }


    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    const passwordRegex =
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[A-Za-z\d!@#$%^&*]{8,}$/;

    let emailans = emailRegex.test(email.value);
    let passwordans = passwordRegex.test(password.value);

    let isValid = true;

    // EMAIL VALIDATION
    if (!emailans) {
        document.querySelector("#emailError").textContent = "Email is incorrect";
        document.querySelector("#emailError").style.display = "initial";
        isValid = false;
    }

    // PASSWORD VALIDATION
    if (!passwordans) {
        document.querySelector("#passwordError").textContent = "Password is incorrect";
        document.querySelector("#passwordError").style.display = "initial";
        isValid = false;
    }

    // SUCCESS MESSAGE
    if (isValid) {
        document.querySelector("#resultMessage").textContent = "Everything is correct";
    }
});
