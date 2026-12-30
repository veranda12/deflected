@AGENTS.md

## Konteks Pekerjaan

- **Kunci website (selesai, sudah dibuka), 2026-12-30.** Sempat dikunci sementara: `src/proxy.ts` membalas semua request dengan 503 (commit `a40af00`). Kunci dihapus di commit `9d3c839`; production terverifikasi kembali 200 (`/`, `/katalog`, `/robots.txt`; `/admin` 307 ke login). Kalau perlu mengunci lagi: `git revert 9d3c839`. Hostinger: Deploy otomatis dari `main` aktif, tidak ada pengaturan hPanel yang diubah. Domain di DomaiNesia (NS domainesia), A record → Hostinger 46.202.186.45, tidak diubah.
- **Deps, 2026-12-15.** `cross-spawn` di-bump ke 7.1.2 (CVE-2026-137199), commit `f79ee1d`, sudah di-push. Vite tidak dipakai proyek ini. Sisa `npm audit`: `ws` via `miniflare`/`wrangler` (belum ditangani). Build Next 16.4.3 menampilkan rekomendasi upgrade keamanan Next.js (belum ditangani).
