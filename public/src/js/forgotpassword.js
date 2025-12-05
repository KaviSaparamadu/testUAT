$("#email-login").on("keyup", async () => {
    document.getElementById("email-err").style.display = "none";
    var x = document.forms["login-form"]["email"].value;
    var atpos = x.indexOf("@");
    var dotpos = x.lastIndexOf(".");
    if (atpos<1 || dotpos<atpos+2 || dotpos+2>=x.length) {
        document.getElementById("email-err-formate").innerHTML = "Please enter a valid email"
        return false;
    }else{
        document.getElementById("email-err-formate").style.display = "none";
    }

});

$.ajaxSetup({
    headers: {
        'X-CSRF-TOKEN': $('meta[name="csrf-token"]').attr('content')
    }
});

// $('#forgotPasswordForm').on('submit', function(e) {
//     e.preventDefault();

//     $.ajax({
//         url: "/forgot-password-request",
//         type: "POST",
//         data: {
//             _token: $('input[name="_token"]').val(),
//             email: $('#email').val()
//         },
//         success: function(response) {
//             alert(response.message);
//         },
//         error: function(xhr) {
//             $('#error-messages').html('<p style="color:red;">' + xhr.responseJSON.message + '</p>');
//         }
//     });
// });


document.getElementById('forgotPasswordForm').addEventListener('submit', function(e) {
    e.preventDefault();

    let email = document.getElementById('email').value;
    let token = document.querySelector('input[name="_token"]').value;

    fetch(forgotPasswordRoute, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
            'X-CSRF-TOKEN': token,
            'Accept': 'application/json'
        },
        body: JSON.stringify({ email: email })
    })
    .then(response => response.json())
    .then(data => {
        console.log(data);
        alert(data.message);
    })
    .catch(error => {
        console.error(error);
        alert('Something went wrong!');
    });
});
