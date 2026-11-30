# Triage Matrix — all 31 open upstream PRs

Status as of Jinnang v2.0.5 (2026-11-30). Every open pull request in
[eligrey/FileSaver.js](https://github.com/eligrey/FileSaver.js/pulls) at fork
time (`cea522b`, 2022-07-27) is listed here with an explicit disposition.
"Upstream #N" refers to the original PR; links go to the upstream discussion.

## Adopted in v2.0.5

| Upstream PR | Author | What we took | Where |
| --- | --- | --- | --- |
| [#779](https://github.com/eligrey/FileSaver.js/pull/779) / [#832](https://github.com/eligrey/FileSaver.js/pull/832) | @TheBatmanofButler, @ynsacc2024-sys | `console.error` in the web-worker noop branch — `saveAs()` no longer fails silently in workers | `src/FileSaver.js`, `dist/*` |
| [#661](https://github.com/eligrey/FileSaver.js/pull/661) | @hudovisk | SamsungInternet: click synchronously instead of `setTimeout(…, 0)`, which the browser's "Block automatic downloads" swallows (#660) | `src/FileSaver.js`, `dist/*` |
| [#751](https://github.com/eligrey/FileSaver.js/pull/751) / [#600](https://github.com/eligrey/FileSaver.js/pull/600) | @MailCube024, @Revitate | `bom(blob, opts)` is now applied on the object-URL path too, so `autoBom` works in the download-attribute branch | `src/FileSaver.js`, `dist/*` |
| [#602](https://github.com/eligrey/FileSaver.js/pull/602) | @cristinecula | Named ESM export (`export { saveAs }`) + `"module": "src/FileSaver.js"` entry for bundlers | `src/FileSaver.js`, `package.json` |
| [#654](https://github.com/eligrey/FileSaver.js/pull/654) | @llunn | SSR safety — adopted in simplified form: `typeof navigator !== 'undefined'` guards on the top-level UA checks. (The current master structure already defers all DOM access behind the worker branch, so the full UMD rewrite wasn't needed; Node smoke test passes.) | `dist/FileSaver.js` |

## Resolved upstream (verified against current master)

| Upstream PR | Author | Why no action needed |
| --- | --- | --- |
| [#637](https://github.com/eligrey/FileSaver.js/pull/637) / [#629](https://github.com/eligrey/FileSaver.js/pull/629) | @gabsoftware, @E-train-Liu | Both patch the old `isWebKit = /AppleWebKit/.test(…)` line. Current master replaced it with `isMacOSWebView`, which additionally requires `!/Safari/` — Chrome's UA always contains `Safari`, so Chrome can no longer take the WebKit branch. Verified by reading master at `cea522b`. |
| [#620](https://github.com/eligrey/FileSaver.js/pull/620) | @jdeanquin-dg | mocha compatibility: current structure defers `HTMLAnchorElement` access until a real window is present; requiring the UMD in Node (no DOM) passes. |
| [#533](https://github.com/eligrey/FileSaver.js/pull/533) | @liborm85 | Same root cause as #620 — DOM access is already deferred; covered by the Node smoke test. |

## Closed (spam / accidental)

| Upstream PR | Author | Reason |
| --- | --- | --- |
| [#827](https://github.com/eligrey/FileSaver.js/pull/827) | @sdnjjml | "Create 123" — accidental file, no change |
| [#724](https://github.com/eligrey/FileSaver.js/pull/724) | @continuousscale25 | "Create BIGLEAF" — accidental file, no change |

## Superseded (dev toolchain replaced)

All eight dependabot bumps touch `package-lock.json` dev dependencies only —
none affect the shipped `dist/` files. The revival uses a fresh toolchain
(terser) with a regenerated lockfile:

[#787](https://github.com/eligrey/FileSaver.js/pull/787),
[#784](https://github.com/eligrey/FileSaver.js/pull/784),
[#781](https://github.com/eligrey/FileSaver.js/pull/781),
[#772](https://github.com/eligrey/FileSaver.js/pull/772),
[#771](https://github.com/eligrey/FileSaver.js/pull/771),
[#770](https://github.com/eligrey/FileSaver.js/pull/770),
[#720](https://github.com/eligrey/FileSaver.js/pull/720),
[#701](https://github.com/eligrey/FileSaver.js/pull/701)

## Planned (next releases)

| Upstream PR | Author | Disposition |
| --- | --- | --- |
| [#691](https://github.com/eligrey/FileSaver.js/pull/691) | @xiaoluntian | Content-Disposition filename fallback — planned v2.1 |
| [#755](https://github.com/eligrey/FileSaver.js/pull/755) | @wuliupo | ajax `headers` + POST data options — planned v2.1 (opt-in API) |
| [#717](https://github.com/eligrey/FileSaver.js/pull/717) | @agoutam27 | `credentials` for cross-origin downloads — planned v2.1 (opt-in, needs security review) |
| [#503](https://github.com/eligrey/FileSaver.js/pull/503) | @lancelot-lewis | `onprogress` callback — planned v2.1 (API addition) |
| [#775](https://github.com/eligrey/FileSaver.js/pull/775) | @botsteve | Sanitize invalid filename characters (Edge behaviour, fixes #580/#584) — planned v2.1 |

## Under review / deferred

| Upstream PR | Author | Disposition |
| --- | --- | --- |
| [#760](https://github.com/eligrey/FileSaver.js/pull/760) | @Cheng0x | `createObjectURL` "overload resolution failed" on newer Chrome — reproducing before changing call shape |
| [#673](https://github.com/eligrey/FileSaver.js/pull/673) | @ehsanzarei2 | iOS Safari re-save in popup — needs reproduction on modern iOS |
| [#738](https://github.com/eligrey/FileSaver.js/pull/738) | @cyanxxx | Safari 6 popup/download path — deferred, legacy target |
| [#612](https://github.com/eligrey/FileSaver.js/pull/612) | @evgeniy-polyakov | FileReader fallback for iOS Chrome — modern iOS Chrome handles the download attribute; re-verifying before adopting |

---

Counts: **5 adopted** (covering 10 PRs), **3 resolved upstream**, **2 closed**,
**8 superseded**, **5 planned**, **4 under review / deferred** = 31 + 1
(#779/#832 and #751/#600 are duplicate pairs, counted once each above).
