// 1. تحديد تاريخ الإطلاق بشكل آمن
var countDownDate = new Date();
// countDownDate.setDate(1); // تحديد اليوم أولاً لتجنب خطأ تجاوز الأشهر القصيرة
countDownDate.setMonth(countDownDate.getMonth() + 6);
// countDownDate.setHours(0, 0, 0, 0);

console.log("تاريخ الإطلاق:", countDownDate);

var x = setInterval(function () {
  var now = new Date();
  var diff = countDownDate - now;

  // دالة مساعدة لتحديث العناصر بأمان وتجنب توقف الكود
  const updateElement = (id, value) => {
    const el = document.getElementById(id);
    if (el) el.innerHTML = value;
  };

  // إذا انتهى العد التنازلي
  if (diff < 0) {
    clearInterval(x);
    updateElement("months", "00");
    updateElement("days", "00");
    updateElement("hours", "00");
    updateElement("minutes", "00");
    updateElement("seconds", "00");
    return;
  }

  // حساب دقيق للأشهر والأيام
  var tempDate = new Date(now);
  var months = 0;

  while (tempDate < countDownDate) {
    var nextMonth = new Date(tempDate);
    nextMonth.setMonth(nextMonth.getMonth() + 1);

    if (nextMonth <= countDownDate) {
      months++;
      tempDate = nextMonth;
    } else {
      break;
    }
  }

  var remainingDiff = countDownDate - tempDate;
  var days = Math.floor(remainingDiff / (1000 * 60 * 60 * 24));
  var hours = Math.floor(
    (remainingDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60),
  );
  var minutes = Math.floor((remainingDiff % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((remainingDiff % (1000 * 60)) / 1000);

  // دالة لتنسيق الأرقام بإضافة صفر
  const formatTime = (time) => (time < 10 ? "0" + time : time);

  // تحديث العرض مع الحماية من غياب العناصر وإضافة الصفر للجميع
  updateElement("months", formatTime(months));
  updateElement("days", formatTime(days));
  updateElement("hours", formatTime(hours));
  updateElement("minutes", formatTime(minutes));
  updateElement("seconds", formatTime(seconds));
}, 1000);

// التحقق من صحة النموذج
(() => {
  "use strict";

  const forms = document.querySelectorAll(".needs-validation");

  Array.from(forms).forEach((form) => {
    form.addEventListener(
      "submit",
      (event) => {
        event.preventDefault();
        event.stopPropagation();

        if (!form.checkValidity()) {
          // النموذج غير صحيح - عرض الأخطاء
          form.classList.add("was-validated");
        } else {
          // النموذج صحيح
          const emailInput = form.querySelector('input[type="email"]');
          const email = emailInput ? emailInput.value : "بريد غير محدد";

          alert("شكراً! سنرسل لك إشعار على: " + email);
          form.reset();
          form.classList.remove("was-validated");
        }
      },
      false,
    );
  });
})();
