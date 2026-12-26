# Search hint and category label cut off on a narrow phone

**Status** — Fixed and retested during development.  
**Severity** — Low. Filtering still worked, but users could not read the full controls.  
**Environment** — macOS 27.3.1, Chrome 159.0.8154.113 in mobile emulation, 320 × 844 CSS pixels, local Next.js development server.

## Steps to reproduce on the original layout

1. Open the directory and set the viewport to 320 × 844.
2. Leave the search box empty and select **All categories**.
3. Read the placeholder and the closed dropdown next to **Reset**.

**Expected** — Both labels fit without opening the dropdown or scrolling.

**Actual** — The search hint ended at “or ci” and the dropdown showed “All categori”. The dropdown had 86 px for text that needed about 105 px. Checking only for page overflow missed the issue.

## Fix and verification

In `app/globals.css`, hide the decorative category icon and reduce the left padding on screens up to 360 px wide. In `components/Directory.tsx`, shorten the placeholder to “Search name, category or city” and keep the full accessible name.

At 320 px the dropdown now has 120 px for text. Both labels were visible on the retest at 320, 360, 361 and 390 px. Filtering and resetting also worked at 320 px.
