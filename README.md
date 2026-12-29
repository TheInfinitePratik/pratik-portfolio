# Pratik Mishra — Portfolio

A responsive, motion-led developer portfolio built with React, Vite and Framer Motion. It includes a printable resume page and a protected content studio powered by Supabase.

## Run locally

```bash
npm install
cp .env.example .env.local
npm run dev
```

The public portfolio works with its bundled starter content when Supabase is not configured. The admin content studio requires Supabase credentials.

## Secure admin setup

1. Create a Supabase project at https://supabase.com.
2. Open the Supabase SQL Editor and run the complete `supabase/schema.sql` file from this repository.
3. In Supabase Dashboard > Project Settings > API, copy the project URL and the public anon/publishable key.
4. Add them to a local `.env.local` file:

   ```env
   VITE_SUPABASE_URL=https://YOUR-PROJECT.supabase.co
   VITE_SUPABASE_ANON_KEY=YOUR-PUBLIC-ANON-KEY
   ```

5. In Supabase Dashboard > Authentication > Users, create your private admin login. Disable public sign-ups in Authentication settings.
6. Copy the new Auth user's UUID and run this statement in the SQL Editor, replacing both placeholders:

   ```sql
   insert into public.admin_users (user_id, email)
   values ('AUTH-USER-UUID', 'your-admin-email@example.com');
   ```

7. Add the same two environment variables to the Vercel project (Production and Preview), then redeploy.
8. Visit `/admin` and sign in. You can update the profile, projects, skills, certificates, resume, education and experience.
9. Open `/resume` to preview the printable CV. Use the print dialog's "Save as PDF" option, or upload your own finished PDF from the admin panel.

## Security notes

- The browser uses only the Supabase public anon/publishable key. Row Level Security in `supabase/schema.sql` protects edits.
- Never put a Supabase service-role key in a `VITE_*` variable or frontend source code.
- Only user IDs explicitly inserted into `public.admin_users` can update website content or upload/delete portfolio assets.
- The certificate and resume bucket is publicly readable so visitors can view assets you choose to publish.

## Content and project accuracy

The starter project list is based on repositories and README files available in the linked GitHub profile. Update descriptions, technology tags and live URLs from the admin portal as projects evolve. Add certificates only after you have the actual credential or verification link.

## Build

```bash
npm run build
npm run preview
```

## Links

- Portfolio source: https://github.com/TheInfinitePratik/pratik-portfolio
- GitHub: https://github.com/TheInfinitePratik
- Email: pratikmishra79986@gmail.com
- LinkedIn: https://www.linkedin.com/in/pratik-mishra-182385316/
