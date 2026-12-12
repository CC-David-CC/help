# Desktop Help

The Desktop opens this window from Apps → Help. The public viewer bundles
`apps/system/help/index.mjs` from this repository. The package export in
`webos/index.mjs` is a separate guide with a different host interface.

Search the quick guides by app or task. Expand a topic to see the steps.
An Open button uses the same Desktop launch entry as the Apps menu. Escape
or Clear search resets the filter. No app opens automatically. Each Help
window keeps its search and expanded topics until closed. The contact link,
terminal storage note, issue reporting steps and project credits remain below.

Run `node --test tests/desktop-help.test.mjs` to check the public entry.
In a browser, search for an unknown topic and clear it. Search for Files
and download, open the matching guide, then choose Open Files. Confirm the
window opens and returning to Help preserves the filter. Check the buttons
in dark mode and make sure closing and reopening Help resets the filter.
