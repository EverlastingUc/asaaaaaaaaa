(() => {
  const chapters = {
    "01": { title: "The Time We Waste Criticising Others", file: "chapters/01-the-time-we-waste-criticising-others.md" },
    "02": { title: "Why Do We Waste Time?", file: "chapters/02-why-we-waste-time.md" },
    "03": { title: "Who Are We?", file: "chapters/03-who-are-we.md" },
    "04": { title: "Hypoliskic Thinking", file: "chapters/04-hypoliskic-thinking.md" },
    "05": { title: "Hypoliskic Thinking 1", file: "chapters/05-hypoliskic-thinking-1.md" },
    "06": { title: "Metacognition", file: "chapters/06-metacognition.md" },
    "07": { title: "How We Think", file: "chapters/07-how-we-think.md" },
    "08": { title: "Hypoliskic Thinking 2", file: "chapters/08-hypoliskic-thinking-2.md" },
    "09": { title: "Hypoliskic Thinking 3", file: "chapters/09-hypoliskic-thinking-3.md" },
    "10": { title: "Mastery of Hypoliskic Thinking", file: "chapters/10-mastery-of-hypoliskic-thinking.md" }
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
      target.innerHTML = window.DOMPurify.sanitize(window.marked.parse(markdown));
      window.scrollTo(0, 0);
    })
    .catch((error) => {
      target.textContent = error.message + " ";
      const link = document.createElement("a");
      link.href = chapter.file;
      link.textContent = "Open the Markdown chapter";
      target.appendChild(link);
    });
})();