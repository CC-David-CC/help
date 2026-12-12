# Help

This independently owned system application provides the rebuilt desktop's
Desktop, Account files and Documents guide. Its public `@webos/help` entrypoint
mounts synchronously and retains one topic selection per window. Buttons and
authorized `select`/`inspect` operations share the same implementation, with
explicit instance, session, resource and caller identities. Disposal removes
listeners and refuses late authorized operations. No account credentials, file
service, guest system or network request is needed by the guide itself.

The extracted `apps/system/help/` entrypoint and history are preserved unchanged.
That old guide describes the former beta and Linux guest filesystem. The new
entrypoint deliberately documents the rebuilt account-file workflow and uses
the current public mount contract; it does not load the old host interface.

Component checks use Node24:

```sh
node --experimental-vm-modules --test tests/help.test.mjs
```

Those focused checks use a synthetic DOM. Actual window hosting, keyboard input
and multiple-instance behavior require the parent's browser acceptance test.
Providing an authorized operation interface does not establish server-side
agent delegation.

### Desktop guest workflow, December 12, 2026

The WebOS viewer uses `apps/system/help/index.mjs`. In a browser preview,
the searchable guides worked on both **Intel UHD Graphics 620** and
**SwiftShader**. Chromium 141 used a desktop at 1366 × 810 and emulated
touch at 390 × 844 and 820 × 1040. No GPU-only requirement was observed.

From Apps → Help, try an unknown topic and clear it. Enter **Files download**,
expand the matching guide, and use **Open Files**. The Files window opens
through the standard Desktop menu action. Returning to Help preserves the
filter. Escape clears it. The support link, credits and terminal-storage note
remain below the guides. The browser test checked the link without sending mail.

Run `node --test tests/desktop-help.test.mjs` for the public entry. The preview
covered an anonymous guest. Physical touch, signed-in roles, other browsers
and delegated commands remain unverified.
