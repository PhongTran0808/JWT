$(document).ready(function() {

    $("#login").click(function(event) {
        event.preventDefault();

        var email = document.getElementById('email').value;
        var password = document.getElementById('password').value;

        var basicInfo = JSON.stringify({
            email: email,
            password: password
        });

        $.ajax({
            type: "POST",
            url: "/auth/login",
            dataType: "json",
            contentType: "application/json; charset=utf-8",
            data: basicInfo,

            success: function(data) {

                localStorage.setItem('token', data.token);

                window.location.href = "/user/profile";

                console.log("SUCCESS: Logged in. Token saved.");
            },

            error: function(e) {
                // ĐĂNG NHẬP THẤT BẠI
                alert("Login Failed: Bad credentials or server error.");
                console.log("ERROR: ", e.responseText);
            }
        });
    });

    if (window.location.pathname === "/user/profile") {

        var jwtToken = localStorage.getItem('token');

        if (jwtToken) {
            $.ajax({
                type: "GET",
                url: "/users/me",
                dataType: "json",
                contentType: "application/json; charset=utf-8",

                beforeSend: function(xhr) {
                    xhr.setRequestHeader('Authorization', 'Bearer ' + jwtToken);
                },

                success: function(data) {

                    console.log("SUCCESS: Profile data retrieved.");
                    $("#profile-name").text(data.fullName);
                    $("#profile-email").text(data.email);

                    $('#profile-info').html('Hello ' + data.fullName + ' (' + data.email + ')! You have successfully accessed a secured API.');

                },

                error: function(e) {
                    alert("Session expired or invalid token. Please log in again.");
                    console.log("ERROR: ", e.responseText);

                    // Xóa token cũ và chuyển hướng về trang đăng nhập
                    localStorage.removeItem('token');
                    window.location.href = "/login";
                }
            });
        } else {
            window.location.href = "/login";
        }
    }

    $("#logout").click(function() {
        localStorage.removeItem('token');
        window.location.href = "/login";
    });
});