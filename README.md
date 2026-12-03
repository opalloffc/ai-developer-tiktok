# AI-Developer TikTok Companion Portal

Website pendamping gratis untuk kebutuhan registrasi dan verifikasi **TikTok Developer Portal** (`developers.tiktok.com`) bagi aplikasi desktop **AI-Developer**.

## URL Publik (GitHub Pages)

Setelah repository `opalloffc/ai-developer-tiktok` dipush ke GitHub dan GitHub Pages aktif (`Settings -> Pages -> Source: GitHub Actions` atau `Deploy from branch: main`), URL Anda akan menjadi:

- **Website URL**: `https://opalloffc.github.io/ai-developer-tiktok/`
- **Terms of Service URL**: `https://opalloffc.github.io/ai-developer-tiktok/terms.html`
- **Privacy Policy URL**: `https://opalloffc.github.io/ai-developer-tiktok/privacy.html`
- **OAuth Redirect URI (Web Bridge)**: `https://opalloffc.github.io/ai-developer-tiktok/callback.html`
- **OAuth Redirect URI (Desktop Loopback)**: `http://127.0.0.1:43821/tiktok/callback`

## Cara Verifikasi Domain di TikTok Developer Portal

1. Buka `developers.tiktok.com` -> pilih App Anda -> masuk ke menu **URL Prefix / Domain Verification**.
2. Download file verifikasi yang diberikan TikTok (format: `tiktok-developers-site-verification=XXXXXXXX.txt`).
3. Simpan file `.txt` tersebut langsung di folder root repository ini (`outputs/code/tiktok-web/`).
4. Jalankan `git add . && git commit -m "Add TikTok domain verification" && git push`.
5. Klik **Verify** di TikTok Developer Portal.

## Cara Deploy ke GitHub Pages

1. Buat repository kosong bernama `ai-developer-tiktok` (Public) di akun GitHub `opalloffc`.
2. Di folder `outputs/code/tiktok-web/`, jalankan:
   ```powershell
   git push -u origin main
   ```
3. Di GitHub repository `opalloffc/ai-developer-tiktok`, buka **Settings -> Pages**:
   - Pilih **Source: GitHub Actions** (workflow `.github/workflows/deploy-pages.yml` sudah tersedia), atau pilih **Deploy from a branch -> main / (root)**.
4. Tunggu sekitar 30 detik hingga URL `https://opalloffc.github.io/ai-developer-tiktok/` aktif dengan HTTPS.
