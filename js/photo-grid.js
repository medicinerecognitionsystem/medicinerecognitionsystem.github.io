// The blister packs: one pocket for each photo, in the same place for every version.
{
  const versions = document.getElementById("versions");
  const detail = document.getElementById("detail");
  const buttons = document.querySelectorAll("[data-kind]");
  const FIRST_SHOWN = "english_117";

  const isRight = (photo, version) => answer(photo, version).verdict === "right";
  const timesRight = (photo) => VERSIONS.filter((version) => isRight(photo, version)).length;

  // Photos that more versions read come first, then those that version 0 read.
  const photos = [...PHOTOS].sort(
    (a, b) =>
      timesRight(b) - timesRight(a) || isRight(b, VERSIONS[0]) - isRight(a, VERSIONS[0]),
  );

  let kind = ""; // "web", "phone", or both when empty
  let current = photos.findIndex((photo) => photo.photo === FIRST_SHOWN);

  const isCounted = (photo) => !kind || photo.kind === kind;

  function showDetail(index) {
    current = index;
    const photo = photos[index];
    for (const cells of versions.querySelectorAll(".cells")) {
      cells.querySelector(".on")?.classList.remove("on");
      cells.children[index].classList.add("on");
    }
    const packet = element("p", "detail-packet", "On the packet: ");
    packet.append(element("strong", "", photo.packet));

    const answers = element("ul");
    for (const version of VERSIONS) {
      const { verdict, names } = answer(photo, version);
      const line = element("li");
      line.append(
        element("i", `mark ${verdict}`),
        element("span", "soft", version.name),
        element("span", "", names || "nothing found"),
      );
      answers.append(line);
    }

    const title = element("h3", "", photo.photo);
    title.append(element("span", "soft", ` ${photo.kind} photo`));
    detail.replaceChildren(title, packet, answers);
  }

  /** The next photo that is counted, going round at the ends. */
  function step(by) {
    let index = current;
    do index = (index + by + photos.length) % photos.length;
    while (!isCounted(photos[index]));
    showDetail(index);
  }

  /** photo-table.js answers this. */
  function showInTable() {
    document.dispatchEvent(new CustomEvent("show-photo", { detail: photos[current].photo }));
  }

  function versionPack(version) {
    const counted = photos.filter(isCounted);
    const right = counted.filter((photo) => isRight(photo, version)).length;

    const summary = element("p", "", `${right} of ${counted.length} photos`);
    summary.append(element("br"), element("span", "soft", version.how));

    const cells = element("div", "cells");
    cells.setAttribute("role", "img");
    cells.setAttribute(
      "aria-label",
      `${version.name}: every medicine right in ${right} of ${counted.length} photos`,
    );
    for (const photo of photos) {
      const cell = element("i", `mark ${answer(photo, version).verdict}`);
      cell.classList.toggle("off", !isCounted(photo));
      cells.append(cell);
    }

    const speed = element("p", "speed");
    speed.append(element("b", "", "Speed"), version.speed);

    const pack = element("div", "pack");
    const share = `${Math.round((100 * right) / counted.length)}%`;
    pack.append(element("h3", "", version.name), element("div", "big", share), summary, cells, speed);
    return pack;
  }

  function render() {
    versions.replaceChildren(...VERSIONS.map(versionPack));
    showDetail(isCounted(photos[current]) ? current : photos.findIndex(isCounted));
  }

  /** The number of the pocket under the pointer, if its photo is counted. */
  function pocketAt(event) {
    const cell = event.target.closest(".cells i");
    if (!cell) return -1;
    const index = [...cell.parentNode.children].indexOf(cell);
    return isCounted(photos[index]) ? index : -1;
  }

  versions.addEventListener("pointerover", (event) => {
    const index = pocketAt(event);
    if (index >= 0 && index !== current) showDetail(index);
  });

  // A finger cannot point first, so a tap only chooses the photo.
  versions.addEventListener("click", (event) => {
    const index = pocketAt(event);
    if (index < 0) return;
    showDetail(index);
    if (event.pointerType === "mouse") showInTable();
  });

  document.getElementById("previous").addEventListener("click", () => step(-1));
  document.getElementById("next").addEventListener("click", () => step(1));
  document.getElementById("in-table").addEventListener("click", showInTable);

  for (const button of buttons) {
    button.addEventListener("click", () => {
      kind = button.dataset.kind;
      choose(buttons, button);
      render();
    });
  }

  render();
}
