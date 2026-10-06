# Security

## Reporting a problem

Email [arunneupane0000@gmail.com](mailto:arunneupane0000@gmail.com) with what you found and how to repeat it. Please do not open a public issue until it is fixed.

Only the latest version on the main branch is looked after.

## What there is to attack

The site is static. It has no accounts, database, payment form or server code that accepts input.

- Orders, dates and settings live in the visitor's own browser storage
- Orders leave only through a WhatsApp message that the visitor sends
- The contact form posts to Web3Forms. Its access key is public by design and can only deliver mail to the shop
- `/stockroom` edits a draft in the visitor's own browser. It cannot change the live shop

Reports about scripts running from a link or a catalogue file, or about the service worker serving the wrong thing, are especially useful.
