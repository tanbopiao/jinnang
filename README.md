<h2 align="center">
    <br>
    锦囊 Jinnang — FileSaver.js (community revival)
    <br>
    An HTML5 saveAs() FileSaver implementation
</h2>

<p align="center">
  <a href="#why-jinnang">Why Jinnang</a> •
  <a href="#revival-status">Revival status</a> •
  <a href="#usage">Usage</a> •
  <a href="#contributing">Contributing</a> •
  <a href="#acknowledgments">Acknowledgments</a>
</p>

---

**Why Jinnang (锦囊)?** The jinnang is the brocade pouch of Chinese legend — a bag holding exactly what you'll need, kept safe until the moment comes. Saving a file to disk from the browser is exactly that: handing the user a pouch with their data in it. The name honors the tool's essence.

This is a **community revival** of [FileSaver.js](https://github.com/eligrey/FileSaver.js) — the client-side file-saving solution for browsers that don't natively support the HTML5 `saveAs()` / Blob download, used by virtually every web app that exports files.

The upstream project has been effectively dormant: the last commit to `main` was July 2022, the last release v2.0.4 shipped August 2020, and **31 pull requests** sat unreviewed while 182 open issues accumulated. The community never stopped contributing — the maintainers stopped responding. This repository continues that work.

## Revival status

- **Fork basis**: upstream `main` at `cea522b` (2022-07-27), preserving full history and the original license.
- **Triage**: all 31 open pull requests were reviewed and triaged; browser-compatibility fixes land first (Samsung Browser, iOS Chrome WebKit detection, SSR safety), then the web-worker error-visibility cluster.
- **Upstream invitation**: every PR and issue author is invited to bring their original PR/issue number here — see [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md) for the full honor roll.
- The original README is preserved at [docs/README-upstream.md](docs/README-upstream.md).

## Usage

```bash
npm install jinnang  # or: filesaver revival build
```

```javascript
import { saveAs } from 'jinnang';

saveAs(new Blob(["hello, world"], { type: "text/plain;charset=utf-8" }), "hello.txt");
```

## Contributing

Pull requests welcome — bring your original upstream PR number if you had one, and it will be honored in review order.

## Acknowledgments

FileSaver.js was created by [Eli Grey](https://github.com/eligrey) and shaped by hundreds of contributors. Every open PR and issue author at fork time is listed in [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md).

## License

This project retains the [original upstream license](LICENSE). Upstream copyright and license are preserved in full.
