document.getElementById("bookingForm").addEventListener("submit", function (e) {
  e.preventDefault();

  // ❗ لا يوجد تحقق من صحة البيانات
  // سيتم الحجز حتى لو كانت البيانات خاطئة

  let message = document.getElementById("message");
  message.textContent = "✅ تم تأكيد الحجز (حتى لو كانت البيانات غير صحيحة)";
  message.style.color = "green";
});
