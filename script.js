(() => {
  const available = document.querySelectorAll('.chapter-card.available').length;
  const label = document.getElementById('progress-label');
  if (label) label.textContent = available + ' of 10 available';

  // Keep the reading experience simple and dependency-free.
  document.querySelectorAll('a[href$=".md"]').forEach((link) => {
    link.setAttribute('target', '_blank');
    link.setAttribute('rel', 'noopener');
  });
})();
