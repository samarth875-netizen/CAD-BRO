# CAD model folder (fixed files)

Put your three STL files in this folder with these exact names:

```
public/models/software.stl   → 02 · Software   (right column)
public/models/pro.stl        → 03 · Become Pro (left column)
public/models/start.stl      → 04 · Start Now  (large viewport)
```

Rules:

- No upload button. No drag and drop. The site loads these files automatically.
- Do not rename the files. The paths are fixed in `src/content/content.js`.
- After you add or replace a file, refresh the page (or rebuild with `npm run build`).
- If a file is missing, the viewport stays clean and white.
