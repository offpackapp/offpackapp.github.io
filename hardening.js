/* Replaces the inline onclick on the boot-error "Try again" button, which a strict CSP blocks. */
document.addEventListener('click', function (e) {
  var b = e.target && e.target.closest ? e.target.closest('#boot button') : null;
  if (b) location.reload();
});
