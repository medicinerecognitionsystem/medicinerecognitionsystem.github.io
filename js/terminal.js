// Adds a Copy button to each terminal window.
{
  const SHOWN_FOR = 2000; // milliseconds

  async function copy(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      return false; // Blocked by the browser
    }
  }

  function select(node) {
    const range = document.createRange();
    range.selectNodeContents(node);
    const selection = getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
  }

  for (const terminal of document.querySelectorAll(".terminal")) {
    const lines = [...terminal.querySelectorAll(".command")].map((line) => line.textContent);
    const button = element("button", "", "Copy");
    button.type = "button";
    button.setAttribute("aria-label", `Copy the commands: ${terminal.dataset.name}`);

    const status = element("span", "hidden-text");
    status.setAttribute("role", "status");

    let timer;
    button.addEventListener("click", async () => {
      const done = await copy(lines.join("\n"));
      if (!done) select(terminal.querySelector("pre"));
      button.textContent = done ? "Copied" : "Selected";
      status.textContent = done ? "Commands copied" : "Commands selected. Copy them with the keyboard";
      button.classList.add("copied");
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = "Copy";
        status.textContent = "";
        button.classList.remove("copied");
      }, SHOWN_FOR);
    });

    terminal.querySelector(".terminal-top").append(button, status);
  }
}
