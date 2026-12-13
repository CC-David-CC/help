# Help

Choose **Apps → Help** on the WebOS desktop. On a phone, tap **Minimize (−)**
in the title bar of the current window to reveal Apps. Help opens directly
to search and expandable tasks in the current desktop theme.

## First minute

- Search **Files download** to find out how to keep a copy of guest work.
  Tap the matching row or press Enter when there is one guide. Choose
  **Open Files** and return to Help. The search stays in that window.
- In the search field, use Escape or **Clear search**. Try **weather default**
  for account locations, **GPU Monitor** for the browser graphics check or
  **report an issue** for the support email. Leave out private details.
- Search a launcher name such as **Spreadsheet** for its Apps menu path.
  **Linux X11** points to the active ARM64 version. Account tools such as
  **Inventory** require sign-in and may also require permission.

The 16 quick guides use plain language and large touch controls. Start with
Files, Text Editor or Calculator. Transfers and dispatches require more care.
The guides explain what to check. Opening a guide or searching never performs
a transaction, sends a message or launches an app. Only reviewed guides have
Open buttons. They recheck the account and menu before using Desktop's
standard launch action. Menu actions, private shortcuts and disabled entries
are excluded from the directory.

## Integration

The WebOS viewer bundles `apps/system/help/index.mjs` through the parent
`scripts/build_viewer.mjs`. The viewer uses the current desktop menu for
paths. When the launcher catalog changes, compare its display labels and
account-only entries with `menuLabels`, `accountApps` and the task list.

In a signed-in window, the in-page Desktop command registry exposes
`find-help`. Select the open Help window and pass only a nonblank `query`
of up to 100 characters, for example `{"query":"weather default"}`.
Search and the command use the same matches. The result contains `tasks`
with steps, menu path, access guidance and Open button availability, `apps`
with other menu paths, and `account` with matching names that require access.
This read-only command leaves the visible search unchanged. It is removed on
close and rejects an account change. It provides no remote transport.

The separate `@webos/help` export in `webos/index.mjs` has its own host
contract for Desktop, Account files and Documents. Its authorized `select`
and `inspect` operations target a specific instance, session and resource.
Each window holds its own selection. Disposal cancels late work.

## Verification

Run both component suites with Node 24 from this repository.

```sh
node --experimental-vm-modules --test tests/*.test.mjs
```

On December 12, 2026 an offline Chromium 141 Desktop preview passed on both
**Intel UHD Graphics 620** and **SwiftShader software rendering**. Help
needed no GPU-only features in these checks. The guest workflow ran at
1366 × 810 and at emulated touch sizes of 320, 390 and 820 × 810. It covered
finding Help, searching, recovery from no results, keyboard and touch controls,
opening Files, returning to Help and opening GPU Monitor. Weather map layers
were stubbed offline. The support link was checked without sending mail.

Separate local simulations checked all 179 launcher labels across guest,
signed-in and expanded-permission menus, including unavailable entries.
They also checked command parity and changed accounts. These are directory
checks. Only Files and GPU Monitor were launched from Help. Live account
grants, physical touch, external communication and other browsers remain
unverified for this revision.

## WebOS first-use checks on December 13, 2026

In **Help**, try **Manage users**, **Sponsorships**, **API keys**, **renewal**
or **business reference**. The last query includes both account settings and
Fleet. Pick a guide when several match. Guests see sign-in guidance for
restricted settings. The signed-in `find-help` command searches the same
instructions. The checks included an empty result and returning from Account
Management with the query still present.

The local WebOS checks used Chromium 141 with an Intel UHD 620 and with
SwiftShader software rendering at 390 and 1366 CSS pixels. An 820 pixel
layout ran in software. Touch was emulated. Physical phones and assistive
technology still need separate trials.
