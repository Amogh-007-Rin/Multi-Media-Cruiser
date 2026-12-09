const port = Number(Bun.env.PORT ?? 3000);
const hostname = Bun.env.HOST ?? "127.0.0.1";

const server = Bun.serve({
  hostname,
  port,
  async fetch(request) {
    const url = new URL(request.url);
    const pathname = decodeURIComponent(url.pathname);
    const filePath = pathname.endsWith("/")
      ? `out${pathname}index.html`
      : `out${pathname}`;
    const file = Bun.file(filePath === "out" ? "out/index.html" : filePath);

    if (await file.exists()) {
      return new Response(file);
    }

    return new Response(Bun.file("out/404.html"), { status: 404 });
  },
});

console.log(`Serving out/ at http://${server.hostname}:${server.port}`);
