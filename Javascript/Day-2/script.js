
// [DATE : 21/12/2026]

let registrationform = document.getElementById("registrationform");

registrationform.onsubmit = function(e) {

    e.preventDefault();

    // Get Input Values
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let password = document.getElementById("password").value;
    let confirm = document.getElementById("confirmpassword").value;


    // Name Validation
    if (name == "") {
        document.getElementById("nameerror").innerText = "Enter Name";
    }
    else {
        document.getElementById("nameerror").innerText = "";
    }


    // Email Validation
    if (email == "") {
        document.getElementById("emailerror").innerText = "Enter Email";
    }
    else {
        document.getElementById("emailerror").innerText = "";
    }


    // Phone Validation
    if (phone == "") {
        document.getElementById("phoneerror").innerText = "Enter Phone Number";
    }
    else {
        document.getElementById("phoneerror").innerText = "";
    }


    // Password Validation
    if (password == "") {
        document.getElementById("passworderror").innerText = "Enter Password";
    }
    else {
        document.getElementById("passworderror").innerText = "";
    }


    // Confirm Password Validation
    if (confirm == "") {
        document.getElementById("confirmpassworderror").innerText = "Confirm Password";
    }
    else if (password != confirm) {
        document.getElementById("confirmpassworderror").innerText = "Password Not Match";
    }
    else {
        document.getElementById("confirmpassworderror").innerText = "";
    }


  if (name != "" && email != "" && phone != "" && password != "" && confirm != "" && password == confirm) {

    registrationform.reset();

    document.getElementById("successMessage").innerText = "Registration Successful!";
}

};


// Reset Button
registrationform.onreset = function() {

    document.getElementById("nameerror").innerText = "";
    document.getElementById("emailerror").innerText = "";
    document.getElementById("phoneerror").innerText = "";
    document.getElementById("passworderror").innerText = "";
    document.getElementById("confirmpassworderror").innerText = "";
    document.getElementById("successMessage").innerText = "";

};
