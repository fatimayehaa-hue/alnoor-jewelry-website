alert("الجافا شغال");

// ===== الجزء 1: التحقق من نموذج الاتصال =====

// نجيب النموذج من الصفحة عن طريق الـ id
var form = document.getElementById("contactForm");

// هذا الشرط حتى ما يظهر خطأ في الصفحات اللي ما بيها نموذج
if (form != null) {

  // نربط حدث الإرسال (submit) بدالة
  form.addEventListener("submit", function (event) {

    // نمنع الصفحة من الإرسال والتحديث التلقائي
    event.preventDefault();

    // نقرأ القيم اللي كتبها المستخدم
    var name = document.getElementById("name").value;
    var email = document.getElementById("email").value;
    var subject = document.getElementById("subject").value;
    var message = document.getElementById("message").value;

    // نجيب الفقرة اللي نعرض بيها الرسالة
    var msg = document.getElementById("msg");

    if (name == "" || email == "" || subject == "" || message == "") {
      // إذا أي حقل فارغ
      msg.innerHTML = "الرجاء ملء جميع الحقول";
      msg.style.color = "red";
    } else if (email.indexOf("@") == -1) {
      // إذا البريد ما بيه علامة @
      msg.innerHTML = "البريد الإلكتروني غير صحيح";
      msg.style.color = "red";
    } else {
      // إذا كل شي صحيح
      msg.innerHTML = "تم إرسال رسالتك بنجاح، شكراً لك";
      msg.style.color = "green";
    }
  });
}


// ===== الجزء 2: معرض الصور الصغير =====

// نجيب الصورة الكبيرة
var bigImage = document.getElementById("bigImage");

// نجيب كل الصور الصغيرة (قائمة nodeList)
var thumbs = document.getElementsByClassName("thumb");

// هذا الشرط حتى ما يظهر خطأ في الصفحات اللي ما بيها معرض
if (bigImage != null) {

  // حلقة تمر على كل صورة صغيرة
  for (var i = 0; i < thumbs.length; i++) {

    // نربط حدث الضغط (click) بكل صورة
    thumbs[i].addEventListener("mouseover", function () {

      // this تعني الصورة الصغيرة اللي انضغط عليها
      // ننسخ مسارها ووصفها إلى الصورة الكبيرة
      bigImage.setAttribute("src", this.getAttribute("src"));
      bigImage.setAttribute("alt", this.getAttribute("alt"));
    });
  }
}