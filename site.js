// Print one part of a page (colouring sheet, classroom kit), copy the podcast link, play one audio at a time.
document.addEventListener("click", function (e) {
  var p = e.target.closest("[data-print]");
  if (p) {
    var cls = "print-" + p.dataset.print;
    document.body.classList.add(cls);
    window.addEventListener("afterprint", function () { document.body.classList.remove(cls); }, { once: true });
    window.print();
    return;
  }
  var c = e.target.closest("[data-copy]");
  if (!c) return;
  var label = c.querySelector("[data-label]");
  var text = label ? label.textContent : "";
  var say = function (msg) {
    if (!label) return;
    label.textContent = msg;
    c.classList.add("is-done");
    setTimeout(function () { label.textContent = text; c.classList.remove("is-done"); }, 2400);
  };
  var fallback = function () {
    var code = document.getElementById(c.getAttribute("aria-controls") || "");
    if (code) {
      var r = document.createRange();
      r.selectNodeContents(code);
      var s = window.getSelection();
      s.removeAllRanges();
      s.addRange(r);
      say("Selected, now copy it");
    } else {
      say(c.dataset.copy);
    }
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(c.dataset.copy).then(function () { say("Copied"); }, fallback);
  } else {
    fallback();
  }
});
document.addEventListener("play", function (e) {
  document.querySelectorAll("audio").forEach(function (a) { if (a !== e.target) a.pause(); });
}, true);
