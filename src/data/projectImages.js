/**
 * What: every screenshot in src/assets/Projects, keyed by its file name
 * without the extension. To give a project a picture, drop a file with the
 * matching name into that folder; no code change is needed.
 * Used by: src/data/projects.js.
 */
const files = import.meta.glob("../assets/Projects/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
});

export const projectImages = Object.fromEntries(
  Object.entries(files).map(([file, url]) => [
    file.split("/").pop().replace(/\.\w+$/, ""),
    url,
  ]),
);
