# 004. WhatsApp-only booking and enquiries

Status: Accepted

## Context
The client prefers WhatsApp for communication and bookings, and most guests arrive on mobile. A static site cannot process forms or payments without a service.

## Decision
Every call to action opens a `wa.me` link with a prefilled message (for example room and "dates to confirm"). There is no enquiry form, booking engine or payment. The number is a placeholder in site config until confirmed. Email and the map stay on the contact page.

## Consequences
- No backend, no spam handling, no form data to protect.
- Availability is handled in conversation, not on the site.
- A booking engine can be added later if the client needs one.
