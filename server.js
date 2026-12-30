const files = new Set(["index.html", "blog.html", "style.css", "game.js"]);
const portArg = process.argv.findIndex(a => a === "--port");
const port = Number(portArg >= 0 ? process.argv[portArg + 1] : process.env.PORT || 5173);
Bun.serve({
  hostname: "0.0.0.0",
  port,
  fetch(request) {
    const path = new URL(request.url).pathname;
    const name = path === "/" ? "index.html" : path.slice(1);
    if (!files.has(name)) return new Response("Not found", { status: 404 });
    return new Response(Bun.file(new URL(name, import.meta.url)));
  }
});
console.log("Robot Royale listening on port " + port);
