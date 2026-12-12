function showImage(path, text) {
  var big = document.getElementById("bigImage");
  big.setAttribute("src", path);
  big.setAttribute("alt", text);
}


function checkForm() {
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var subject = document.getElementById("subject").value;
  var message = document.getElementById("message").value;

  var msg = document.getElementById("msg");

  if (name == "" || email == "" || subject == "" || message == "") {
    msg.innerHTML = "الرجاء ملء جميع الحقول";
    msg.style.color = "red";
  } else {
    msg.innerHTML = "تم إرسال رسالتك بنجاح، شكراً لك";
    msg.style.color = "green";
  }
}