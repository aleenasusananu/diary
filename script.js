let openButton= document.getElementById("open-diary");
let popup= document.getElementById("password-popup");
let passwordInput = document.getElementById("password-input");
let unlockButton = document.getElementById("unlock-button");
let cancelButton = document.getElementById("cancel-button");
let errorMessage = document.getElementById("error-message");
let showPassword = document.getElementById("show-password");

openButton.addEventListener("click", function() {
    popup.classList.remove("hidden");
});

showPassword.addEventListener("change", function() {
    if (showPassword.checked) {
        passwordInput.type = "text";
    }
    else{
        passwordInput.type= "password";
    }

});

unlockButton.addEventListener("click", function() {
    let password= passwordInput.value;
    if(password === "1234"){
        window.location.href = "page.html";
    }
    else{
        errorMessage.textContent = "Wrong password try again.";

    }

});