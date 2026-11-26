# Help phone qualification

Launch **Help** in WebOS. The hosted app builds from `apps/system/help/index.mjs` and uses the desktop theme. This pass used live Help source `5d51ef88` on a Galaxy S10+ with Chrome `158.0.8127.92` and a 411 CSS-pixel viewport. Hosted Chromium repeated the same checks at 1300 CSS pixels.

1. Open Help and find the desktop usage instructions.
2. Find the open-source credits and the project link. The page stays readable in dark mode and fits without horizontal scrolling.
3. Swipe to Report an issue and tap WebOS Issues. The linked GitHub issue list opens. The Help page also shows its email contact link.

These checks cover the three ordinary read-only workflows. Help does not create files.

![Help scrolled to Report an issue on the Galaxy S10+](s10-help-issue.png)
