# medicinerecognitionsystem.github.io

The findings of the Medicine Recognition System comparison, as one web page:
https://medicinerecognitionsystem.github.io

| File | What it is |
|---|---|
| `index.html` | The text and structure of the page. It loads nothing from other sites |
| `css/base.css` | Colours for both themes, taken from the capsule icon; text, links and controls |
| `css/layout.css` | Bands and columns |
| `css/hero.css` | The bar with the section links, and the opening with the large capsule |
| `css/photo-grid.css`, `js/photo-grid.js` | The blister packs: one pocket for each photo and version |
| `css/slider.css`, `js/slider.js` | Rows that slide sideways on phones, with a faded edge |
| `css/bars.css` | The bar charts, drawn as capsules |
| `css/changes.css` | The table of what changed in each version, which opens on click |
| `css/label.css` | The limits, set like the label on a medicine box |
| `css/photo-table.css`, `js/photo-table.js` | The table of every photo, with its filters and search |
| `css/terminal.css`, `js/terminal.js` | The commands to run, with their Copy buttons |
| `js/menu.js` | Marks the section being read in the menu |
| `robots.txt`, `sitemap.xml` | Help search engines find the page |
| `share.png` | The picture shown when someone shares the link |
| `js/shared.js` | What the scripts share |
| `js/data.js` | The answer of each version for each of the 143 photos |
| `favicon.svg`, `favicon.ico`, `apple-touch-icon.png` | The capsule icon, drawn for this project |
| `report/medicine-label-recognition.pdf` | The report, opened by the download button |
| `report/medicine-label-recognition.tex`, `report/figures/` | The LaTeX source of the report and its pictures |
| `build_data.py` | Writes `js/data.js` from the [Performance](https://github.com/medicinerecognitionsystem/MedicineRecognitionSystem-Performance) repository |

To see the page before publishing it, open `index.html` in a browser.

The figures in the text of `index.html` are typed in. If the results change, run `build_data.py`
and correct the text and the report as well. To build the report, run
`latexmk -pdf medicine-label-recognition.tex` in `report`, then delete the extra files it leaves.
