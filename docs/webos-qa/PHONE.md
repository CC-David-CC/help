# Help phone qualification

## Current viewer

1. If an app covers the phone screen, tap Minimize (−). Choose Apps → Help.
2. Search for **weather default** and expand the guide. Check the steps and
   the Open button fit without horizontal scrolling. Clear the search.
3. Search for **WebOS Chat** as a guest. Look for sign-in guidance and verify
   there is no launch button. Search **Files download** and open Files.
4. Return to Help and search for **report an issue**. Check that the email
   address is a mail link without sending anything. Scroll to the credits.

The current viewer uses email for reports. The earlier issue tracker link and
the screenshot below belong to a previous release. See the repository README
for the latest emulated touch coverage and remaining physical device checks.

## Historical Galaxy S10+ check

Launch **Help** in WebOS. The hosted app builds from `apps/system/help/index.mjs` and uses the desktop theme. This pass used live Help source `5d51ef88` on a Galaxy S10+ with Chrome `158.0.8127.92` and a 411 CSS-pixel viewport. Hosted Chromium repeated the same checks at 1300 CSS pixels.

1. Open Help and find the desktop usage instructions.
2. Find the open-source credits and the project link. The page stays readable in dark mode and fits without horizontal scrolling.
3. Swipe to Report an issue and tap WebOS Issues. The linked GitHub issue list opens. The Help page also shows its email contact link.

These checks cover the three ordinary read-only workflows. Help does not create files.

![Help scrolled to Report an issue on the Galaxy S10+](s10-help-issue.png)
