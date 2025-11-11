function copyCode(id) {
  const code = document.getElementById(id).textContent;
  navigator.clipboard.writeText(code).then(() => {
    const btn = event.target;
    const original = btn.textContent;
    btn.textContent = "Copied!";
    btn.style.background = "#00ff88";
    btn.style.color = "#000";
    setTimeout(() => {
      btn.textContent = original;
      btn.style.background = "#00d4ff";
      btn.style.color = "#000";
    }, 1500);
  });
}

// Fade-in animation on load
window.onload = () => {
  document.querySelectorAll('.step').forEach((step, i) => {
    step.style.opacity = 0;
    setTimeout(() => {
      step.style.transition = 'opacity 0.5s ease';
      step.style.opacity = 1;
    }, i * 150);
  });
};