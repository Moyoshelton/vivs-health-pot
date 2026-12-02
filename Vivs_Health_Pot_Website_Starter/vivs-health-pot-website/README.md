# Viv's Health Pot — Client-acquisition website

A cinematic editorial React website for a Zimbabwean farming business. This is a public marketing website, not the farm-management application.

## Stack
- React + Vite
- Framer Motion (entrance/reveal transitions)
- GSAP + ScrollTrigger (scroll-linked image movement)
- Lenis (smooth scrolling)
- Lucide React icons

## Run locally
```bash
npm install
npm run dev
```
Production build:
```bash
npm run build
npm run preview
```

## Workbook-grounded service categories
The October 2026 workbook's project lists and sales records support:
- Chick production
- Hatchery services
- Broilers
- Roadrunners
- Egg sales
- Horticulture (sales notes specifically mention tomatoes sold by bucket/crate)
- Goats / livestock activity

Descriptions are intentionally broad where the workbook does not establish a detailed public offer. The site does not publish customer names, phone numbers, transaction amounts, farm stock counts, or internal financial information.

## Before publishing
1. Confirm the public brand name is **Viv's Health Pot** (the workbook itself labels operational sheets "Viv's Farms").
2. Replace the generic WhatsApp link in `src/main.jsx` with the business's approved public number: `https://wa.me/263XXXXXXXXX`.
3. Add approved business location, contact email, phone, opening hours and social profiles if available.
4. Replace generic stock photography with real, approved photos of the farm, poultry, hatchery, eggs and produce. Review each image licence and relevance.
5. Confirm current products, availability, delivery/collection arrangements, prices and any claims before publishing.
7. Run `npm run build` and test mobile layout, enquiry links, keyboard navigation and reduced-motion behavior.

## Notes
- No live inventory, ordering, payment, user accounts or farm-management workflows are included.
- The enquiry button opens WhatsApp with a prefilled message; it currently has no business number configured.
- External Unsplash image URLs are temporary design imagery, not verified photos of Viv's farm.
