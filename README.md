# signetroom (CLI & GitHub Action)

<!-- live-badge-marketplace-mesh -->
[![SignetRoom Live Trust Badge](https://signetroom.com/badge/signetroom.com.svg)](https://signetroom.com/badges) [![GitHub Marketplace](https://img.shields.io/badge/GitHub%20Marketplace-SignetRoom%20Crypto%20Posture%20Action-2088FF?logo=githubactions&logoColor=white)](https://github.com/marketplace/actions/signetroom-cryptographic-posture-check)

> **Embed your own live badge:** [Generate a free SVG trust badge at signetroom.com/badges](https://signetroom.com/badges) · **CI/CD Gate:** [Install from GitHub Marketplace](https://github.com/marketplace/actions/signetroom-cryptographic-posture-check)
<!-- /live-badge-marketplace-mesh -->


Zero-dependency MIT CLI and composite GitHub Action for checking any B2B domain's live cryptographic security posture (HTTPS/TLS, HSTS, CSP, X-Frame-Options, Referrer-Policy, Permissions-Policy, SPF, DMARC, CAA, DNSSEC, and `/.well-known/security.txt`) via SignetRoom's keyless public API (`GET https://signetroom.com/api/check`).

> **Disclaimer:** Technical posture check only. SignetRoom is **not** an AICPA/ISO auditor, **not** legal counsel, and **not** SOC 2 or ISO 27001 certification.

## Quick Start

```bash
npx -y signetroom-cli --domain acme.com --min-score 80
npx -y signetroom-cli --domain acme.com --json
```

## GitHub Action Example

```yaml
- name: Verify B2B Trust Room Posture
  uses: karimdjermoun-svg/signetroom-cli@v0.1.0
  with:
    domain: acme.com
    min-score: "80"
```

## Exit Codes
- `0`: Passed (`score >= --min-score`)
- `1`: Score below `--min-score`
- `2`: Usage, network, or API error

## Run in CI + Live Badge

Add this workflow to `.github/workflows/signetroom.yml` in your repository:

```yaml
name: SignetRoom Cryptographic Posture Check
on: [push, pull_request]
jobs:
  signetroom:
    runs-on: ubuntu-latest
    steps:
      - uses: karimdjermoun-svg/signetroom-cli@v0.1.0
        with:
          domain: acme.com
          min-score: "80"
```

Show a live badge in your README (the image shows the latest stored result for that target, or 'Check Score' if none is stored yet):

```markdown
[![SignetRoom trust posture rating](https://signetroom.com/badge/signetroom.svg?size=micro)](https://signetroom.com/t/signetroom)
```

Create your own badge at [signetroom.com/badges](https://signetroom.com/badges). SignetRoom is a technical posture check, not an AICPA/ISO auditor, not legal counsel, and not SOC 2 or ISO 27001 certification (see disclaimer above).

## Live Research & Free Browser Tools

- **2026 Primary Research:** [B2B SaaS Trust Center Index](https://signetroom.com/benchmarks/b2b-trust-center-index) — Across 75 B2B SaaS vendors, **62.7%** operate a public Trust Center and **69.3%** publish an RFC 9116 `/.well-known/security.txt` file.
- **Free Browser Utilities:**
  - [RFC 9116 security.txt Generator](https://signetroom.com/tools/security-txt-generator) — Generate a spec-compliant `/.well-known/security.txt` with expiration and PGP fields.
  - [Subprocessor List Diff Tool](https://signetroom.com/tools/subprocessor-diff) — Compare GDPR Art. 28 vendor subprocessor lists and produce clean change summaries.
- **Live Keyless Scanner:** [signetroom.com](https://signetroom.com) — Instant B2B Trust Posture verification across TLS, HSTS, CSP, DMARC, CAA, DNSSEC, and `security.txt`.
