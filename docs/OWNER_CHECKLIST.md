# Owner checklist

Everything that can be completed without the owner's identity, accounts, contracts or payment details is automated in this repository. Complete the following in order.

## 1. Connect GitHub to Codex

1. In Codex, open **Settings > Connectors > GitHub**.
2. Select **Connect** and authorize the GitHub account that should own the portfolio.
3. Give the GitHub app access to a repository named `northstar-investment-intelligence`, or create an empty repository with that name first.
4. Return to this task and write: `GitHub autorizado`.

Do not add a README, license or `.gitignore` when creating the empty repository; this project already contains them.

## 2. Choose public visibility

Review the repository once while it is private. Then change **Settings > General > Danger Zone > Change repository visibility** to public. The current license permits portfolio review but does not grant reuse. Replace `LICENSE` with MIT later only if open-source reuse is intentional.

## 3. Replace identity placeholders

1. Create a monitored project email address.
2. Set `SEC_CONTACT_IDENTITY` to `Northstar Investment Intelligence your-email@example.com` in the production secret manager.
3. Add the legal owner/company name, contact email and privacy address to the future Terms and Privacy pages.

Never commit real secrets or `.env` files.

## 4. Select production vendors

- Market data: contract a provider whose license permits display and redistribution.
- Email: configure a transactional provider with SPF, DKIM, DMARC, unsubscribe and suppression handling.
- Billing: create products and prices in the owner's billing account before enabling checkout.
- Domain: buy the chosen domain and connect it only after legal pages and monitoring are ready.

The demo remains explicitly illustrative until these vendors are connected.

## 5. Public launch

1. Run `npm ci`.
2. Run `npm run preflight && npm test && npm run typecheck && npm run lint && npm run build`.
3. Record the short demo using `docs/DEMO_SCRIPT.md`.
4. Publish the text in `docs/LINKEDIN_DRAFT.md`, replacing its placeholders and linking the public repository and demo.
5. Follow the staged rollout and rollback rules in `docs/LAUNCH_PLAN.md`.

## Definition of done

The production launch is complete only when the repository is public, the demo is recruiter-accessible, legal identity and policies are published, licensed data is enabled, monitoring is green and every preflight command passes on the release commit.
