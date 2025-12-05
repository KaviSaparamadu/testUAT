function passwordViewCurr() {
    var x = document.getElementById("curr-pass");
    if (x.type === "password") {
        x.type = "text";
        document.getElementById("curr-view").style.display = "none";
        document.getElementById("curr-no-view").style.display = "block";
    } else {
        x.type = "password";
        document.getElementById("curr-view").style.display = "block";
        document.getElementById("curr-no-view").style.display = "none";
    }
}

function passwordViewnew() {
    var x = document.getElementById("password");
    if (x.type === "password") {
        x.type = "text";
        document.getElementById("view").style.display = "none";
        document.getElementById("no-view").style.display = "block";
    } else {
        x.type = "password";
        document.getElementById("view").style.display = "block";
        document.getElementById("no-view").style.display = "none";
    }
}

function passwordViewCon() {
    var x = document.getElementById("confirm_password");
    if (x.type === "password") {
        x.type = "text";
        document.getElementById("view-con").style.display = "none";
        document.getElementById("no-view-con").style.display = "block";
    } else {
        x.type = "password";
        document.getElementById("view-con").style.display = "block";
        document.getElementById("no-view-con").style.display = "none";
    }
}

function changePass() {
    if (!validateCrrPassword() || !validatenewPassword()) {
        return false;
    }
    return true;

}

function validatePasswordInput(inputName, errorElementId, errorMessage) {
    var x = document.forms["profile-form"][inputName].value;
    if (x == "" || x == null) {
        document.getElementById(errorElementId).innerHTML = errorMessage;
        return false;
    }
    return true;
}

function validateCrrPassword() {
    return validatePasswordInput("curr-pass", "pass-err-curr", "Please enter current password");
}

function validatenewPassword() {
    return validatePasswordInput("password", "pass-err", "Please enter new password");
}

$('#password, #confirm_password').on('keyup', function () {
    if ($('#password').val() == $('#confirm_password').val()) {
        $('#con-pass-err').html('Matching').css('color', 'green');
    } else
        $('#con-pass-err').html('Not Matching').css('color', 'red');
});


$("#curr-pass").on("keyup", async () => {
    document.getElementById("pass-err-curr").style.display = "none";
});


$("#password").on("keyup", async () => {
    document.getElementById("pass-err").style.display = "none";
    // passwordValidationCha();
});


