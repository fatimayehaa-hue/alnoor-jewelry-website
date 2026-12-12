// ===== معرض الصور =====
// الدالة تستلم مسار الصورة ووصفها وتضعهما في الصورة الكبيرة
function showImage(path, text) {
  var big = document.getElementById("bigImage");
  big.setAttribute("src", path);
  big.setAttribute("alt", text);
}


// ===== التحقق من نموذج الاتصال =====
function checkForm() {
  // نقرأ القيم اللي كتبها المستخدم
  var name = document.getElementById("name").value;
  var email = document.getElementById("email").value;
  var subject = document.getElementById("subject").value;
  var message = document.getElementById("message").value;

  // الفقرة اللي نعرض بيها النتيجة
  var msg = document.getElementById("msg");

  if (name == "" || email == "" || subject == "" || message == "") {
    // إذا أي حقل فارغ
    msg.innerHTML = "الرجاء ملء جميع الحقول";
    msg.style.color = "red";
  } else {
    // إذا كل الحقول مملوءة
    msg.innerHTML = "تم إرسال رسالتك بنجاح، شكراً لك";
    msg.style.color = "green";
  }
}