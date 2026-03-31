# FemmeWear by sanasaba

## Current State
- Full storefront with Home, Shop, About, Admin pages
- Footer has a Customer Care section with static span links (not clickable)
- Footer Instagram icon links to generic https://instagram.com (no handle)
- AboutPage has contact info (phone, email, address)

## Requested Changes (Diff)

### Add
- A new CustomerCare page (route: customer-care) with: Contact Us, Shipping & Returns, Size Guide, FAQs, Track My Order sections

### Modify
- Footer Customer Care links: convert span items to clickable buttons/links navigating to customer-care page
- Footer Instagram link: change href to https://instagram.com/Sanasabacollection and add @Sanasabacollection username text

### Remove
- Nothing

## Implementation Plan
1. Create src/frontend/src/pages/CustomerCare.tsx
2. In App.tsx add route for customer-care, pass navigate to Footer
3. In Footer.tsx accept onNavigate prop, fix Customer Care links, update Instagram URL and add handle text
