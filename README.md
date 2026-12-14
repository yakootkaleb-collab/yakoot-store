# YAKOOT STORE MVP

Mobile-first Arabic ecommerce starter (React + Vite), storefront, cart, checkout form, admin product editor and order status panel.

## Quick start
1. Extract this folder and upload the contents to your GitHub repository root.
2. In Vercel, import the repository. Framework preset: Vite. Build: `npm run build`. Output: `dist`.
3. If you want shared persistent products/orders and admin login, create a Supabase project, run `supabase/schema.sql` in SQL Editor, create an Auth user, then insert that user UUID into `yakoot_admins` (SQL commented at end).
4. In Vercel Project Settings > Environment Variables, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` (Supabase publishable/anon key), then redeploy.
5. Locally copy `.env.example` to `.env` and fill those two values for development.

## Important limitations of this MVP
- Admin authentication is Supabase Auth. Admin access depends on the `yakoot_admins` table and RLS policies.
- Checkout currently accepts cash on delivery only.
- Product photos use image URLs (no upload UI/storage integration yet).
- The order insert policy is permissive for demo checkout. Production should add server-side validation, anti-spam/rate limiting, verified totals, and carefully designed customer/order privacy before advertising it as a production store.
- If Supabase env variables are missing, the app falls back to local demo data stored in browser localStorage; this is not shared or reliable for real orders.

## Product gallery and color selection update
- Customers can browse uploaded product images using the thumbnail gallery on each product card.
- Customers must select one of the product's configured colors before adding it to the cart.
- The selected color is retained as a separate cart variant and included in each submitted order item (`color`).
- To show the gallery, upload multiple image files when creating or editing a product. To enable color selection, enter color names separated by commas in the admin color field.
