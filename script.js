let count = 0;

function increaseCounter() {
  count++;
  document.getElementById("count").innerText = count;
}

function toggleDark() {
  document.body.classList.toggle("dark");
}

function shareDua() {
  if (navigator.share) {
    navigator.share({
      title: "دعاء للمتوفى",
      text: "لا تنسَ الدعاء للمتوفى",
      url: window.location.href
    });
  } else {
    alert("انسخ الرابط وشاركه للأجر 🤍");
  }
}
