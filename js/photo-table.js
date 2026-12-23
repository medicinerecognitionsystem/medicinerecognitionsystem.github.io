// The table with the answer for every photo, its filters and its search.
{
  const rows = document.getElementById("rows");
  const count = document.getElementById("count");
  const search = document.getElementById("find");
  const buttons = document.querySelectorAll("[data-show]");

  const MEANING = {
    right: "every medicine right",
    partial: "some right, none wrong",
    wrong: "a wrong medicine named",
    nothing: "nothing found",
  };

  const FILTERS = {
    all: () => true,
    v2: (photo) => photo.v2[0] !== "right",
    wrong: (photo) => VERSIONS.some((version) => answer(photo, version).verdict === "wrong"),
  };

  let show = "v2";

  function contains(photo, words) {
    const names = VERSIONS.map((version) => answer(photo, version).names);
    return [photo.photo, photo.packet, ...names].join(" ").toLowerCase().includes(words);
  }

  /** The label is shown beside the cell on phones, where the table has no heading. */
  function tableCell(label, ...content) {
    const made = element("td");
    made.dataset.label = label;
    made.append(...content);
    return made;
  }

  function tableRow(photo) {
    const row = element("tr");
    row.dataset.photo = photo.photo;
    row.append(tableCell("Photo", photo.photo), tableCell("Packet", photo.packet));
    for (const version of VERSIONS) {
      const { verdict, names } = answer(photo, version);
      const made = tableCell(version.name, element("i", `mark ${verdict}`), names || "nothing");
      made.title = MEANING[verdict];
      row.append(made);
    }
    return row;
  }

  function render() {
    const words = search.value.trim().toLowerCase();
    const found = PHOTOS.filter((photo) => FILTERS[show](photo) && contains(photo, words));
    count.textContent = `${found.length} ${found.length === 1 ? "photo" : "photos"}`;
    rows.replaceChildren(...found.map(tableRow));
  }

  function setFilter(button) {
    show = button.dataset.show;
    choose(buttons, button);
    render();
  }

  for (const button of buttons) button.addEventListener("click", () => setFilter(button));

  // A search looks through all the photos.
  search.addEventListener("input", () => {
    if (search.value && show !== "all") setFilter(document.querySelector('[data-show="all"]'));
    else render();
  });

  // Sent by photo-grid.js, with the name of a photo to find here.
  document.addEventListener("show-photo", (event) => {
    search.value = "";
    setFilter(document.querySelector('[data-show="all"]'));
    const row = rows.querySelector(`[data-photo="${event.detail}"]`);
    row.classList.add("found");
    row.tabIndex = -1;
    row.focus({ preventScroll: true });
    row.scrollIntoView({ block: "center" });
  });

  render();
}
