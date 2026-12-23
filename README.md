<h2 align="center">
    <br>
    锦囊 Jinnang — FileSaver.js (community revival)
    <br>
    An HTML5 saveAs() FileSaver implementation
</h2>
> 保存网络锚点：[github.com/tanbopiao](https://github.com/tanbopiao)（网络枢纽）· [huodouai.com](https://huodouai.com)（维护者站点）· 对齐收编网络装修标准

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
- **Triage**: all 31 open pull requests have explicit dispositions in [TRIAGE.md](TRIAGE.md) — 5 adopted (10 PRs), 3 verified resolved upstream, 8 superseded dev-dependency bumps, 5 planned, 4 under review, 2 closed as accidental.
- **v2.0.5 code changes** (2026-11-30): web-worker `saveAs()` now fails loudly instead of silently (#779/#832); SamsungInternet downloads work with "Block automatic downloads" (#661); `autoBom` is honoured on the object-URL path (#751/#600); named ESM export for bundlers (#602); SSR-safe UA checks (#654, simplified). Smoke tests: `npm test`.
- **Upstream invitation**: every PR and issue author is invited to bring their original PR/issue number here — see [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md) for the full honor roll.
- The original README is preserved at [docs/README-upstream.md](docs/README-upstream.md).

## Usage

**npm package**: `jinnang` is live on the npm registry:

```bash
npm install jinnang
```

```javascript
import { saveAs } from 'jinnang';   // ESM (bundler)
// or: const { saveAs } = require('jinnang');  // CommonJS

saveAs(new Blob(["hello, world"], { type: "text/plain;charset=utf-8" }), "hello.txt");
```

## Contributing

Pull requests welcome — bring your original upstream PR number if you had one, and it will be honored in review order.

## Acknowledgments

FileSaver.js was created by [Eli Grey](https://github.com/eligrey) and shaped by hundreds of contributors. Every open PR and issue author at fork time is listed in [ACKNOWLEDGMENTS.md](ACKNOWLEDGMENTS.md).

## License

This project retains the [original upstream license](LICENSE). Upstream copyright and license are preserved in full.


## FAQ

**What is jinnang?**
Jinnang (jinnang) is a community revival of [FileSaver.js](github.com/eligrey/FileSaver.js) maintained by the tanbopiao preservation network, kept aligned with the network's curation standard and actively maintained.

**How does this relate to the upstream project?**
All credit for the original project belongs to the upstream authors. This repository preserves their work with attribution and license intact, and adds ongoing maintenance on top; it is not affiliated with or endorsed by the upstream project.

**Who maintains this repository?**
The [tanbopiao preservation network](https://github.com/tanbopiao) — maintainer site: [huodouai.com](https://huodouai.com).

**What license does it use?**
The upstream license is preserved as-is (see LICENSE).

<!-- PORTAL:START (auto portal links, do not remove) -->

---

<p align="center">🧩 <a href="https://www.modelscope.cn/profile/zongyuanroot">魔搭 · ModelScope 作品页</a></p>
<!-- PORTAL:END -->

## Agent 一键接入

```bash
npm install jinnang
```

- 自装手册：[docs/agent-setup.md](docs/agent-setup.md)
- 技能卡：[SKILL.md](SKILL.md)
