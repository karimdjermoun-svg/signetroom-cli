# signetroom (CLI & GitHub Action)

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
