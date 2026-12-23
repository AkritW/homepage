# akritw.com

Personal research homepage for Akrit Woranithiphong ([https://akritw.com](https://akritw.com)).

## Build

Pure static HTML with minified Tailwind CSS v4 inlined (zero runtime JavaScript, zero custom CSS rules):

```bash
bun install --frozen-lockfile
bun run build
```

Outputs `dist/index.html` for Cloudflare Pages.
