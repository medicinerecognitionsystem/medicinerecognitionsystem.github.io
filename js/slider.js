// Tells each sliding row where it has more to show, so that css/slider.css can fade
// that edge.
{
  for (const row of document.querySelectorAll(".slider")) {
    const update = () => {
      const end = row.scrollWidth - row.clientWidth;
      row.classList.toggle("more-left", row.scrollLeft > 2);
      row.classList.toggle("more-right", row.scrollLeft < end - 2);
    };
    row.addEventListener("scroll", update, { passive: true });
    new ResizeObserver(update).observe(row);

    // A button that is chosen while half hidden comes fully into view.
    row.addEventListener("click", (event) => {
      const button = event.target.closest("button");
      if (button) {
        const middle = button.offsetLeft - (row.clientWidth - button.offsetWidth) / 2;
        row.scrollTo({ left: middle, behavior: "smooth" });
      }
    });
    update();
  }
}
