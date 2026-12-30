import { NextResponse } from "next/server";

// Site-wide lock: every request (pages, admin, API, assets) gets a 503 page until SITE_LOCKED=false is set
// or this file is removed. 503 + Retry-After tells search engines the outage is temporary.
const locked = process.env.SITE_LOCKED !== "false";

const page = `<!doctype html>
<html lang="id">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Website tidak tersedia</title>
<style>
  body { margin: 0; min-height: 100dvh; display: grid; place-items: center; padding: 24px 16px; box-sizing: border-box;
    background: #fff; color: #0f172a; font-family: system-ui, -apple-system, "Segoe UI", sans-serif; }
  main { max-width: 32rem; }
  h1 { margin: 0 0 12px; font-size: 1.75rem; line-height: 1.25; }
  p { margin: 0; color: #475569; line-height: 1.6; }
</style>
</head>
<body>
<main>
  <h1>Website ini sedang tidak tersedia</h1>
  <p>Layanan website ini ditangguhkan sementara. Untuk informasi lebih lanjut, silakan hubungi pengelola website.</p>
</main>
</body>
</html>`;

export function proxy() {
  if (!locked) return NextResponse.next();
  return new NextResponse(page, {
    status: 503,
    headers: { "Content-Type": "text/html; charset=utf-8", "Cache-Control": "no-store", "Retry-After": "86400" },
  });
}
