document.addEventListener("DOMContentLoaded", function () {
    let pinInput = document.querySelector("#pin_change");
    let nextBtn = document.querySelector(".next_pin");
    let prevBtn = document.querySelector(".pre_pin");

    let codes = [];
    let currentIndex = 0;

    async function fetchCodes(count = 10) {
        try {
            let data = await apicall("/generate-unique-codes", { count: count }, "GET");
            if (data.codes && data.codes.length > 0) {
                codes = [...codes, ...data.codes]; // Append new codes
                if (pinInput.value === "") {
                    pinInput.value = codes[currentIndex];
                }
                prevBtn.style.display = 'none';
            } else {
                console.error("No codes received from the server.");
            }
        } catch (error) {
            console.error("Error fetching codes:", error);
        }
    }

    nextBtn.addEventListener("click", function () {
        if (currentIndex < codes.length - 1) {
            currentIndex++;
            pinInput.value = codes[currentIndex];
            prevBtn.style.display = 'inline-block';
        } else {
            fetchCodes(10); // Load 10 more codes when reaching the last one
        }
    });

    prevBtn.addEventListener("click", function () {
        if (currentIndex > 0) {
            currentIndex--;
            pinInput.value = codes[currentIndex];
        }

        if (currentIndex === 0) {
            prevBtn.style.display = 'none';
        }
    });

    fetchCodes(10); // Initially fetch 10 codes
});


document.addEventListener("DOMContentLoaded", function () {
    let pinInput = document.querySelector("#pin_change");
    let confirmPinInput = document.querySelector("#confirm_pin");
    let pinError = document.querySelector("#pin_error");

    confirmPinInput.addEventListener("input", function () {
        this.value = this.value.toUpperCase();

        if (this.value === pinInput.value) {
            pinError.style.display = "none";
            confirmPinInput.style.border = "2px solid green";
        } else {
            pinError.style.display = "inline";
            confirmPinInput.style.border = "2px solid red";
        }
    });
});

$(document).ready(function () {
    $.ajaxSetup({
        headers: {
            'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
        }
    });

    $("#password_input").on("input", async function () {
        let userId = $("#user_id_pin").val();
        let password = $(this).val();
        let errorSpan = $("#password_error");

        if (!userId || !password) return;

        try {
            let response = await apicall("/check-password", { user_id: userId, password: password }, "POST");

            if (response.valid) {
                errorSpan.hide();
                $("#password_input").css("border-bottom", "1px solid green");
            } else {
                errorSpan.text("Incorrect Password!").show();
                $("#password_input").css("border-bottom", "1px solid red");
            }
        } catch (error) {
            errorSpan.text("Server error, please try again").show();
            $("#password_input").css("border-bottom", "1px solid red");
            console.error("Error:", error);
        }
    });
});

$(document).ready(function () {
    $("#set-pin-form").on("submit", async function (e) {
        e.preventDefault();

        let userId = $("#user_id_pin").val();
        let pin = $("#pin_change").val();
        let confirmPin = $("#confirm_pin").val();
        let password = $("#password_input").val();
        let pinError = $("#pin_error");
        let passwordError = $("#password_error");
        let submitButton = $("#submit_button");

        pinError.hide();
        passwordError.hide();

        if (pin !== confirmPin) {
            pinError.text("Pins do not match!").show();
            $("#confirm_pin").css("border-bottom", "1px solid red");
            return;
        }

        submitButton.prop("disabled", true);

        try {
            let data = {
                user_id: userId,
                pin: pin,
                confirm_pin: confirmPin,
                password: password,
                _token: $('meta[name="csrf-token"]').attr("content"),
            };

            let res = await apicall("/set-pin", data, "POST");

            if (res.success) {
                location.reload();
            } else {
                passwordError.text(res.error || "An error occurred").show();
                $("#password_input").css("border-bottom", "1px solid red");
                submitButton.prop("disabled", false);
            }
        } catch (error) {
            passwordError.text("An unexpected error occurred").show();
            $("#password_input").css("border-bottom", "1px solid red");
            submitButton.prop("disabled", false);
        }
    });
});