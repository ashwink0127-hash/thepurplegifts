/* ================================================================
   SUPABASE CONFIG — fill these two lines in with your own project.

   Where to find them:
   1. Go to https://supabase.com and create a free project.
   2. In your project dashboard, go to: Project Settings > API
   3. Copy the "Project URL" into SUPABASE_URL below.
   4. Copy the "anon public" key into SUPABASE_ANON_KEY below.

   Full setup steps (including the database table) are in README.md.
   ================================================================ */

const SUPABASE_URL = "YOUR_SUPABASE_PROJECT_URL";      // e.g. "https://abcdefgh.supabase.co"
const SUPABASE_ANON_KEY = "YOUR_SUPABASE_ANON_KEY";    // the long "anon public" key

// Creates the shared client used by every page.
// Named `sbClient` (not `supabase`) so it doesn't collide with the
// global `supabase` object provided by the Supabase CDN script.
const sbClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
