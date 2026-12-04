(() => {
  const chapters = {
    "01": {
      title: "The Time We Waste Criticising Others",
      file: "chapters/01-the-time-we-waste-criticising-others.md"
    },
    "02": {
      title: "Why Do We Waste Time?",
      file: "chapters/02-why-we-waste-time.md"
    }
  };

  const target = document.getElementById("chapter");
  const id = new URLSearchParams(window.location.search).get("chapter");
  const chapter = chapters[id];

  if (!chapter) {
    target.innerHTML = '<p class="reader-error">Chapter not found. <a href="./">Return to the book.</a></p>';
    return;
  }

  document.title = chapter.title + " — Ink of the Mind";

  fetch(chapter.file)
    .then((response) => {
      if (!response.ok) throw new Error("Chapter could not be loaded.");
      return response.text();
    })
    .then((markdown) => {
      if (!window.marked || !window.DOMPurify) throw new Error("The reading tools did not load.");
      const html = window.marked.parse(markdown);
      target.innerHTML = window.DOMPurify.sanitize(html);
      window.scrollTo(0, 0);
    })
    .catch((error) => {
      target.innerHTML = '<p class="reader-error">' + error.message + ' Open the <a href="' + chapter.file + '">Markdown chapter</a> instead.</p>';
    });
})();
