# The Purple Gifts — Setup Guide

This site is plain HTML/CSS/JS (no build step) with a real backend powered by
**Supabase** (free tier) for login/signup and order storage.

Follow these steps in order. It takes about 10 minutes.

---

## 1. Create a Supabase project

1. Go to https://supabase.com and sign up (free).
2. Click **New Project**. Pick any name/region, set a database password (save it somewhere).
3. Wait ~1 minute for the project to finish provisioning.

## 2. Get your API keys

1. In your project, go to **Project Settings → API**.
2. Copy the **Project URL**.
3. Copy the **anon public** key (a long string).
4. Open `supabase-config.js` in this folder and paste them in:

```js
const SUPABASE_URL = "https://your-project-ref.supabase.co";
const SUPABASE_ANON_KEY = "your-long-anon-key";
```

## 3. Create the `orders` table

1. In Supabase, go to **SQL Editor → New query**.
2. Paste this and click **Run**:

```sql
create table orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references auth.users(id) not null,
  items jsonb not null,
  total numeric not null,
  created_at timestamptz default now()
);

alter table orders enable row level security;

create policy "Users can view their own orders"
  on orders for select
  using (auth.uid() = user_id);

create policy "Users can insert their own orders"
  on orders for insert
  with check (auth.uid() = user_id);
```

This creates the table AND locks it down so each person can only ever see
or insert their own orders — nobody can read anyone else's order history.

## 4. Email confirmation setting (optional, for testing)

By default, Supabase requires new users to confirm their email before they
can log in. That's good for a real launch, but annoying while testing.

To turn it off temporarily: **Authentication → Providers → Email** →
toggle off **"Confirm email"**. Turn it back on before you launch for real.

## 5. Try it locally

Open `index.html` directly in your browser. You should be able to:
- Sign up with an email + password
- Log in
- Add products to the cart and check out (this writes a row into `orders`)
- View your order on the **My Account** page

## 6. Deploy to Netlify

Since this is static HTML/CSS/JS, there's **no build command** needed —
this avoids the `react-scripts build` error from your last project.

1. Push this folder to a GitHub repo (or drag-and-drop the whole folder
   into Netlify's deploy area at https://app.netlify.com/drop for a
   quick first test).
2. If connecting a GitHub repo in the Netlify dashboard:
   - **Base directory:** leave blank (or point to this folder if it's a
     subfolder of a bigger repo)
   - **Build command:** leave blank
   - **Publish directory:** `.` (this folder itself)
3. Deploy. Your login, signup, shop, and account pages should all work
   the same as they did locally.

---

## Files in this project

| File | Purpose |
|---|---|
| `index.html` | Home page + shop + cart |
| `login.html` | Log in page |
| `signup.html` | Sign up page |
| `account.html` | Order history (requires login) |
| `style.css` | All styling |
| `products.js` | Product catalogue — edit this to change what's for sale |
| `supabase-config.js` | Your Supabase URL + key go here |
| `auth.js` | Shared login/signup/logout logic |
| `shop.js` | Cart, product grid, checkout logic |

## Swapping in real product photos

Right now products use generated placeholder graphics (no external image
files needed). To use real photos: create an `images/` folder, add your
photos, and in `products.js` change each product's `img:` line from the
generated placeholder to a path like `img: "images/candle1.jpg"`.
