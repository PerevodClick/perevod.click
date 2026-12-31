# Perevod.click

Static bilingual website (HTML5, CSS3, Vanilla JavaScript) based on the supplied specification.

## Local preview
Open `index.html` or serve this folder over HTTP.

## GitHub Pages deployment
1. Upload the contents of this folder to a GitHub repository.
2. In Settings → Pages, select the deployment branch and root folder.
3. Set custom domain `perevod.click` (CNAME is included), configure DNS at Dynadot and enable HTTPS.
4. Test `/ru/`, `/en/`, mobile navigation, email drafts, calculator and language switching.

## Implemented
- Separate Russian and English static pages, root language redirect and language switch.
- 8 translation languages / 56 possible directions; duplicate language choice prevented.
- Calculator at $3.20 per billable page, positive integer validation, auto-recalculation and reset.
- Indicative USDT, USDC, BTC, ETH and TON estimates from CoinGecko public API. USD estimate works independently; no stale quote is used on failure.
- Email order draft, copy-text fallback, manual PDF attachment reminder; no upload or server form.
- Services, eight-step workflow, FAQ, reviews placeholder, four mailboxes, sample PDF, privacy drafts, 404, sitemap, robots, favicon.

## Owner checks before launch
- Verify current CoinGecko API terms and explicit permission for commercial display, endpoint availability and rate limits. If not approved, replace the source. No key is embedded.
- Confirm Dynadot Pro current price, mailbox limits, backup/deletion conditions; create four independent mailboxes and configure MX, SPF, DKIM and DMARC.
- Review privacy text after confirming the real data controller, legal status, lawful bases, processors, international transfers and applicable law. It is a draft, not a compliance certification.
- Supply actual full name and signature for real certificates; current sample uses fictional details and visible SAMPLE marking.
- Confirm final logo and certificate wording; review all text and test in target browsers.
- Configure DNS and GitHub Pages HTTPS. The website has not been published to the live domain.

No wallet addresses, private keys, payment monitoring, customer database, document upload, certificate registry or paid backend are included.
