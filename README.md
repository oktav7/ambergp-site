# ambergp.com

One page for Amber Growth Partners: the projects, how long Ed has been building software, and his bio. Plain HTML, nothing to build, no cookies, no trackers, nothing loaded from other servers.

- `docs/` is what GitHub Pages serves. The page is `docs/index.html`; `docs/CNAME` holds the address.
- `docs/github/index.html` and `docs/GitHub.html` are the same page: `/github` and `/GitHub` forward to https://github.com/oktav7/myfeedmyrules-demo. GitHub Pages counts capitals, so each of these spellings has its own file. `docs/404.html` catches the others, such as `/Github`, and is the page for every wrong address. The address of the demo is in all three: change them together.
- `tools/images.js` draws the icons and the link preview: `~/.bun/bin/bun tools/images.js`.
- Look at it: `cd docs && python3 -m http.server 8793 --bind 127.0.0.1`, then http://127.0.0.1:8793

A push to `main` publishes, so every push needs Ed's go.
