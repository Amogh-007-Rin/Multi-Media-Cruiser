# Multi-Media Cruiser

Tauri v2 desktop application with a Next.js App Router frontend, using Bun for
package management and runtime execution. Styling uses Tailwind CSS v4 and
shadcn/ui components are generated into `src/components/ui/`.

## Development

```bash
bun install
bun run dev
```

For the desktop application:

```bash
bun run tauri dev
```

Tauri starts Next.js automatically and loads `http://127.0.0.1:3000`.

## Production

```bash
bun run build
bun run start
bun run tauri build
```

Next.js writes the static export to `out/`, and Tauri embeds it using
`src-tauri/tauri.conf.json`.

## UI components

The shadcn configuration is stored in `components.json`. Add components with
Bun, for example:

```bash
bunx shadcn@latest add card
```

Import generated components through the `@/components/ui/*` alias.
