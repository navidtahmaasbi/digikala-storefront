# Bazaar No · بازارنو

An independent Persian RTL shopping frontend inspired by Digikala. Includes storefront, category browsing, search, price sorting, offers, product details, favorites, guest account, cart, checkout, order history and shopping help. Twelve illustrative products include sample prices in tomans. Cart, favorites and orders persist in browser storage. Delivery inputs are discarded. No real accounts, payment collection or fulfillment.

Use Node 24, then `npm ci` and `npm run dev`. Build with `npm run build` and inspect with `npm run preview`. Open `/digikala-storefront/`. Publish `dist/` under the same base path. Client routes use URL fragments, so static hosts need no rewrites.

## Visual reference

The revised interface follows https://www.digikala.com/ with its logo, campaign banners and product imagery loaded from Digikala public asset URLs. These externally hosted assets require internet access and may change or become unavailable. This is an independent UI demonstration. Product prices and checkout are sample data. Service shortcuts demonstrate navigation and do not provide real financial or delivery services.
