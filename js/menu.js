// Marks the link of the section being read.
{
  const list = document.querySelector("nav .links");
  const links = [...list.querySelectorAll("a")];
  const sections = links.map((link) => document.querySelector(link.hash));
  let marked;

  function mark() {
    const line = innerHeight * 0.35;
    const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
    const passed = sections.filter((section) => section.getBoundingClientRect().top <= line);
    const link = atEnd ? links.at(-1) : links[passed.length - 1];
    if (link === marked) return;
    marked?.removeAttribute("aria-current");
    link?.setAttribute("aria-current", "true");
    marked = link;
    // On phones the links are one line that slides, so bring this one into view.
    const middle = link ? link.offsetLeft - (list.clientWidth - link.offsetWidth) / 2 : 0;
    list.scrollTo({ left: middle });
  }

  let waiting = false;
  function later() {
    if (waiting) return;
    waiting = true;
    requestAnimationFrame(() => {
      waiting = false;
      mark();
    });
  }

  addEventListener("scroll", later, { passive: true });
  addEventListener("resize", later);
  mark();
}
