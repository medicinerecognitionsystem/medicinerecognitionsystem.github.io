// Used by the other scripts. PHOTOS comes from data.js.
//
// These are plain scripts, not modules, so that the page also works when index.html
// is opened straight from a folder.

const VERSIONS = [
  {
    id: "v0",
    name: "Version 0",
    how: "EasyOCR, first name matching",
    speed: "The starting point",
  },
  {
    id: "v1",
    name: "Version 1",
    how: "EasyOCR, second name matching",
    speed: "At most about 1.05× as fast as version 0",
  },
  {
    id: "v2",
    name: "Version 2",
    how: "RapidOCR, new name matching",
    speed: "Reads large photos about 4× as fast as version 1",
  },
  {
    id: "v3",
    name: "Version 3",
    how: "RapidOCR and the matching of version 2, in C++",
    speed: "Not measurably faster than version 2",
  },
];

/** What a version answered for a photo: its verdict, and the names it gave. */
function answer(photo, version) {
  const [verdict, names] = photo[version.id];
  return { verdict, names };
}

/** An element with a class and, if given, text. Text is never read as HTML. */
function element(tag, className = "", text = "") {
  const made = document.createElement(tag);
  if (className) made.className = className;
  if (text) made.textContent = text;
  return made;
}

/** Shows which button of a group is chosen. */
function choose(buttons, chosen) {
  for (const button of buttons) button.setAttribute("aria-pressed", button === chosen);
}
