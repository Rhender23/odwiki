# Reading counts

The site counts how its pages are read, without cookies or visitor identifiers.

`static/assets/flow.js` sends two short messages per page: one when it opens and one when it is left. `worker/index.js` checks them and `worker/traffic.js` stores one row per page view. A row holds the day, the page, the previous page or referring site, seconds in use, depth, and any outside site followed.

It never holds an IP address, browser, location, cookie, or visitor identifier, and search words are never sent. Rows from one person cannot be tied together, so there are no unique or returning visitor numbers. That is deliberate: it is what lets the site count without a consent banner.

Left out: browsers sending Do Not Track or Global Privacy Control, known bots, page reloads, and the owner's own visits. Rows are deleted after 400 days.

## Definitions

- **Visit:** a page opened from anywhere other than this site.
- **Time:** seconds with the page in view, stopping after a minute without scrolling, typing, or moving the pointer.
- **Typical time:** the median.
- **Read down to:** the average of the furthest point reached on the page.

## Limits

If Cloudflare's free daily limit is ever reached, counting pauses until midnight UTC and the public site is not affected. At most 20,000 page views are stored per day.

Set `analytics.readingCounts` to false in `config/site.json` to stop counting.
