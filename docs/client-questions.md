# Client conversation guide

Grouped by what blocks launch. Tick items off as answered. Each item notes where the answer goes.

## 1. Blocks launch (need before go-live)
- [ ] **WhatsApp number** for bookings (digits with country code). The old site shows +91 90512 72020 and +91 82507 99781, and old structured data showed +91 8910882893. Which is current? Goes to `PUBLIC_WHATSAPP_NUMBER`.
- [ ] **Photos:** do they own them? Originals at 3000px or wider, ideally: river and forest view, tea garden, each room type, cottage exterior, dining, campfire, staff and guests (with consent). Aim for 20 to 30. Goes to `src/assets/`.
- [ ] **Rooms:** names, how many of each, bed types, capacity, amenities, views, and prices or "on request". Goes to `src/content/stays/`.
- [ ] **Check-in and check-out times** (old data said 11:00 and 10:00). Goes to `site.json`.
- [ ] **Official name:** "Royal Eco Hut" (old copy sometimes said "Royal Eco Hub").
- [ ] **Domain:** `.com` or `.in`, who owns the registration, and who maintains the site after launch.

## 2. Social and reviews
- [ ] **Instagram profile:** `royal.eco.hut` or `royal_eco_hut`? We only have a location page link. Other accounts (YouTube, WhatsApp channel)?
- [ ] **Social stream approach:** are they happy with curated posts first (they send 6 to 9 links plus photos)? Later, a Business or Creator Instagram account would allow an automatic feed.
- [ ] **Reels:** is the footage their own, and may we feature it?
- [ ] **Reviews:** may we quote 4 and 5 star Google reviews, with first name and initial only? We will pick verbatim and link to Google. Any awards we may mention?
- [ ] **5-star claim:** old structured data said 5-star. Is it real (government or industry rating)? If not, we drop it.
- [ ] **Facebook:** is `facebook.com/royalecohut` the main page? Who posts, and how often?

## 3. Experiences and food
- [ ] **Which experiences are really offered:** jeep safari, tribal dance (on request), campfire barbecue, bird watching, hiking, rock climbing, elephant safari? Seasonality and notice needed.
- [ ] **Safari and activity bookings:** arranged by the resort, or by a partner? Costs?
- [ ] **Dining:** menu highlights, local dishes, dietary options, any organic or local-sourcing claims we may make. Is food included in the stay?
- [ ] **Transfers:** airport, railway station and bus stand pickups. Which stations, is it paid, how much notice?

## 4. Getting there
- [ ] **Distances and travel times:** from NJP and Bagdogra, and to Samsing, Gorumara, Suntalekhola, Bindu, Lali Guras, Rocky Island, Murti and Jholung.
- [ ] **Best months to visit,** and any months closed (monsoon, forest closures).
- [ ] **Policies:** cancellation, children, pets, payment methods, ID requirements.

## 5. Site scope
- [ ] **Blog or journal:** keep it? (The old one is not reviewed.) We suggest skipping at launch.
- [ ] **Languages:** English only, or also Bengali and Hindi?
- [ ] **Analytics:** is Google Analytics fine? Do they have an account, or shall we create one?
- [ ] **Old site:** can we retire it, and redirect `royalecohut.com` once the new one is ready?

## Reference
- Old copy and photos (rights unconfirmed): `source/`, git-ignored.
- Demo content marked as sample: reviews, social posts and stock photos (`docs/asset-credits.md`).
