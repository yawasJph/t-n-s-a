# Next.js + Supabase Authentication

This project is a **Next.js application** bootstrapped with  
[`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

It includes authentication using **Supabase**, supporting:

- Email & Password (`signInWithPassword`)
- Google OAuth
- GitHub OAuth

---

# 🚀 Getting Started

First install the dependencies:

```bash
npm install

Then start the development server:

npm run dev

Open the following URL in your browser:

http://localhost:3000

The application will reload automatically when you edit the code.

⚙️ Environment Variables Setup

This project uses Supabase for authentication.

1️⃣ Rename the environment example file:

.env.example

to:

.env.local

2️⃣ Update the environment variables with your Supabase project credentials.

NEXT_PUBLIC_SUPABASE_URL=<tu_supabase_url>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<tu_supabase_publishable_key>

You can find these values in:

Supabase Dashboard → Project Settings → API

Once configured, the Email & Password authentication (signInWithPassword) will work correctly.

🔐 Authentication Setup (Supabase)

The project supports multiple authentication methods.

1️⃣ Email & Password (signInWithPassword)

Enable email authentication in Supabase:

Go to your Supabase Dashboard

Navigate to:

Authentication → Providers

Enable:

Email

This allows users to authenticate using Email and Password.

2️⃣ Google OAuth

To enable Google login:

Go to Supabase Dashboard

Navigate to:

Authentication → Providers → Google

Enable the provider.

Then configure your Google OAuth credentials.

You must create them in Google Cloud Console.

Required values:

Client ID
Client Secret

Use the following Authorized Redirect URL:

https://<your-project>.supabase.co/auth/v1/callback

Add this URL inside your Google OAuth configuration.

Finally, paste the Client ID and Client Secret into Supabase.

3️⃣ GitHub OAuth

To enable GitHub login:

Go to Supabase Dashboard

Navigate to:

Authentication → Providers → GitHub

Enable GitHub authentication.

Create a GitHub OAuth App in:

GitHub → Settings → Developer Settings → OAuth Apps

Use this Authorization callback URL:

https://<your-project>.supabase.co/auth/v1/callback

Then copy and paste your:

Client ID
Client Secret

into the Supabase GitHub provider configuration.

📁 Project Structure

Example project structure:

app/
components/
lib/
supabase/

Main page:

app/page.tsx

You can start editing this file and the page will update automatically.

🎨 Fonts

This project uses:

next/font

to automatically optimize and load Geist, a modern font family from Vercel.

Documentation:

https://nextjs.org/docs/app/building-your-application/optimizing/fonts

📚 Learn More

Useful resources:

Next.js Documentation
https://nextjs.org/docs

Supabase Documentation
https://supabase.com/docs

Learn Next.js
https://nextjs.org/learn

You can also check the official repository:

https://github.com/vercel/next.js

🚀 Deploy on Vercel

The easiest way to deploy this application is using Vercel.

Deploy directly from your repository:

https://vercel.com/new

More details about deployment:

https://nextjs.org/docs/app/building-your-application/deploying