const btnEl = document.querySelector(".btn");
const inputEl = document.getElementById("input");
const copyIconEl = document.querySelector(".fa-copy");
const alertContainerEl = document.querySelector(".alert-container");

btnEl.addEventListener("click", () => {
    createPassword();
});

copyIconEl.addEventListener("click", () => {
    if (inputEl.value) { // Only run if there is a password to copy
        copyPassword();
        
        // Show the alert
        alertContainerEl.classList.add("active");
        
        // Hide the alert after 2 seconds
        setTimeout(() => {
            alertContainerEl.classList.remove("active");
        }, 2000);
    }
});

function createPassword() {
    // Combined into one line to avoid syntax errors
    const chars = "0123456789QWERTYUIOPASDFGHJKLZXCVBNM!@#$%^&*()_+?:{}[]qwertyuiopasdfghjklzxcvbnm";
    const passwordLength = 14;
    let password = "";

    for (let index = 0; index < passwordLength; index++) {
        const randomNum = Math.floor(Math.random() * chars.length);
        password += chars.substring(randomNum, randomNum + 1);
    }

    inputEl.value = password;
    // Update alert text to show what was copied
    alertContainerEl.innerText = password + " copied!";
}

function copyPassword() {
    inputEl.select();
    inputEl.setSelectionRange(0, 9999); // For mobile compatibility
    navigator.clipboard.writeText(inputEl.value);
}