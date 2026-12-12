# Storefront quality checks

Run `node scripts/check-storefront.cjs` from the repository root before deployment. Uses Node built-ins only. Errors cause a nonzero exit; warnings identify missing media and unconfigured app URLs. Current check passed against repository contents after filling 33 missing localized guide titles. This is a static check, not a browser or registration test, and is not yet attached to a deployment pipeline. Update canonical pricing and fallback values together. No production changes.
