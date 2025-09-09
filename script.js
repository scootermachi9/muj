function sendOTP() {
  const username = document.getElementById("username").value.trim();
  if (!username) {
    alert("Enter username");
    return;
  }
  
  if (username.length !== 10 || !/^\d+$/.test(username)) {
    alert("Username must be a 10-digit number");
    return;
  }

  fetch(`https://muj-otp-5252.twil.io/path_2`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: username, path: 'sendOTP' })
  })
  .then(res => res.json())
  .then(data => {
      console.log(data);
      if ({"success":true,"message":"OTP sent"}) {
        alert("OTP sent!");
        document.getElementById("username-step").style.display = "none";
        document.getElementById("otp-step").style.display = "block";
        document.getElementById("form-title").textContent = "Enter OTP";
      } else if (data.error) {
        alert("Error: " + data.error);
      } else {
        alert("Unknown error occurred"); 
      }
    })
    .catch(err => alert("Request failed: " + err));
}


function verifyOTP() {
  const username = document.getElementById("username").value.trim();
  const otp = document.getElementById("otp").value.trim();

  if (!otp) {
    alert("Enter OTP");
    return;
  }


  fetch(`https://muj-otp-5252.twil.io/path_2`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ username: username, path: 'verifyOTP', otp: otp })
  })
    .then(res => res.json())
    .then(data => {
      if ({"success":true,"message":"OTP sent"}) {
        document.getElementById("message").innerText = "Login Successful!";
        setTimeout(() => {
          window.location.href = "dashboard.html";
        }, 1000);
      } else if (data.error) {
        alert("Error: " + data.error);
      } else {
        alert("Unknown error occurred");
      }
    })
    .catch(err => alert("Request failed: " + err));
}


function resendOTP() {
  sendOTP(); 
}

document.addEventListener("DOMContentLoaded", function () {
  document.getElementById("student-login").addEventListener("click", function () {
    alert("Record not found");
  });
});
