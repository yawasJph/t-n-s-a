# Next.js + Supabase Authentication

This project is a **Next.js application** bootstrapped with  
[`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

It includes authentication using **Supabase**, supporting:

- Email & Password (`signInWithPassword`)
- Google OAuth
- GitHub OAuth

# 🚀 Getting Started

First install the dependencies:

```bash
npm install
```

Then start the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

The application will reload automatically when you edit the code.

## Environment Variables Setup

This project uses Supabase for authentication.

1️⃣ Rename the environment example file:

```bash
.env.example
```

to

```bash
.env.local
```

2️⃣ Update the environment variables with your Supabase project credentials.

```bash
NEXT_PUBLIC_SUPABASE_URL=<tu_supabase_url>
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=<tu_supabase_publishable_key>
```

You can find these values in:

```bash
Supabase Dashboard → Project Settings → API
```

Once configured, the Email & Password authentication (signInWithPassword) will work correctly.

## Authentication Setup (Supabase)

The project supports multiple authentication methods.

1️⃣ Email & Password (signInWithPassword)

Enable email authentication in Supabase:

Go to your Supabase Dashboard

Navigate to:   

```bash
Authentication → Providers
```

Enable:

```bash
Email
```

This allows users to authenticate using Email and Password.

2️⃣ Google OAuth

To enable Google login:

Go to Supabase Dashboard

Navigate to:


```bash
Authentication → Providers → Google
```

Enable the provider.

Then configure your Google OAuth credentials.

You must create them in Google Cloud Console.

Required values:

```bash
Client ID
Client Secret
```

Use the following Authorized Redirect URL:

```bash
https://<your-project>.supabase.co/auth/v1/callback
```

Add this URL inside your Google OAuth configuration.

Finally, paste the Client ID and Client Secret into Supabase.

3️⃣ GitHub OAuth

To enable GitHub login:

Go to Supabase Dashboard

Navigate to:

```bash
Authentication → Providers → GitHub
```

Enable GitHub authentication.

Create a GitHub OAuth App in:

```bash
GitHub → Settings → Developer Settings → OAuth Apps
```

Use this Authorization callback URL:

```bash
https://<your-project>.supabase.co/auth/v1/callback
```

Then copy and paste your:

```bash
Client ID
Client Secret
```

into the Supabase GitHub provider configuration.

## Project Structure

Example project structure:

```bash
app/
components/
lib/
supabase/
```

Main page:

```bash
app/page.tsx
```

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
