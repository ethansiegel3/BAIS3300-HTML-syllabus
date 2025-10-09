// Build a basic table of contents from h2/h3 anchors and add smooth scrolling
document.addEventListener('DOMContentLoaded', () => {
  const article = document.getElementById('syllabus');
  const headings = article.querySelectorAll('h2, h3');
  const tocList = document.getElementById('toc-list');
  const tocToggle = document.getElementById('toc-toggle');

  headings.forEach(h => {
    const id = h.parentElement.id || h.textContent.trim().toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9\-]/g, '');
    h.parentElement.id = id;
    const link = document.createElement('a');
    link.href = '#' + id;
    link.textContent = h.textContent;
    link.addEventListener('click', (e) => {
      e.preventDefault();
      document.getElementById(id).scrollIntoView({behavior:'smooth', block:'start'});
      if (window.innerWidth < 820) toggleToc(false);
    });
    tocList.appendChild(link);
  });

  function toggleToc(forceState) {
    const list = tocList;
    if (typeof forceState === 'boolean') {
      const show = forceState;
      list.hidden = !show;
      tocToggle.setAttribute('aria-expanded', String(show));
      return;
    }
    const isHidden = list.hidden;
    list.hidden = !isHidden;
    tocToggle.setAttribute('aria-expanded', String(!isHidden));
  }

  tocToggle.addEventListener('click', () => toggleToc());

  // Close TOC when clicking outside
  document.addEventListener('click', (e) => {
    const list = tocList;
    if (!list.contains(e.target) && e.target !== tocToggle && window.innerWidth < 820) {
      toggleToc(false);
    }
  });

  // Accessible focus styling: focus visible
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') document.body.classList.add('show-focus');
  });
});