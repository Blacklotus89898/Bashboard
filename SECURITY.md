# Security policy

## Reporting a vulnerability

Report privately through GitHub: the repository's **Security** tab, then **Report a
vulnerability**. Please don't open a public issue or pull request for a security problem.

Include the commit or version (`bashboard_build_info` in `/metrics`), the request or file that
triggers it, and what should have happened. Bashboard is maintained by one person, so there is no
bug bounty and answers can take a few days.

Only the latest [release](https://github.com/Blacklotus89898/Bashboard/releases) gets fixes.

## What counts

- a change to the library or looks without the `X-Authentik-Username` header, or from another site;
- reading or writing a file outside the data folder;
- getting past the upload limits;
- running script in the page through a file name, a song, a look or a look code.

Known limits, not vulnerabilities: anyone who can reach the server can play its library;
`OPEN_EDIT=1` turns the login check off; and the server trusts `X-Authentik-Username`, so the login
proxy must be the only way in.
