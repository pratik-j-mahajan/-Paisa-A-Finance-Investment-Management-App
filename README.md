# Paisa+ 💰

Hey there! This is my personal finance management app that I built to help track expenses, manage investments, and get AI-powered financial advice. I was tired of using multiple apps for different things, so I decided to build one platform that does it all.

![Platform Screenshot](./public/screenshot.png)

## What Does It Do?

I built this app to solve my own finance tracking problems. Here's what you can do with it:

- **Track Your Money** - Keep tabs on all your income and expenses in one place. I added support for multiple accounts because I have a few bank accounts and credit cards.

- **Smart Budgets** - Set monthly budgets and get alerts when you're getting close to your limit. Trust me, this has saved me from overspending more times than I can count!

- **Investment Tracker** - Monitor your stocks and mutual funds. I integrated real-time data so you always know how your portfolio is doing.

- **AI Financial Advisor** - This is my favorite feature! Chat with an AI that actually understands your spending patterns and gives personalized advice. It's powered by Google's Gemini AI.

- **Receipt Scanner** - Just snap a photo of your receipt and the app extracts all the details automatically. No more manual data entry!

- **Email Alerts** - Get notified about budget limits and weekly summaries. I use Resend for this because it's reliable and easy to set up.

## Tech I Used

I wanted to build something modern and scalable, so here's what I went with:

- **Next.js 15** - Using the new App Router because it's faster and cleaner
- **Prisma + PostgreSQL** - For the database (though I'm using SQLite for local development)
- **Clerk** - Handles all the authentication stuff
- **Google Gemini AI** - Powers the financial advisor
- **Tailwind CSS + Shadcn UI** - For styling (I'm not a designer, so pre-built components help a lot!)
- **Google Analytics** - To track how people use the app

## How to Run It Locally

Want to try it out? Here's how:

### What You'll Need

- Node.js (I'm using version 18+)
- A database (I recommend Neon or Supabase for PostgreSQL, but SQLite works fine for testing)
- Clerk account (free tier works)
- Google AI API key (also free to start)

### Setup Steps

1. **Clone the repo**
```bash
git clone https://github.com/pratik-j-mahajan/-Paisa-A-Finance-Investment-Management-App.git
cd ai-finance-platform-main
```

2. **Install everything**
```bash
npm install
```

3. **Set up your environment variables**

Create a `.env.local` file and add your keys. Check out `env.local.sample` for the full list, but here are the important ones:

```bash
# Database
DATABASE_URL=your_database_url_here

# Clerk (get these from clerk.com)
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_key
CLERK_SECRET_KEY=your_secret

# Google AI (get from ai.google.dev)
GOOGLE_AI_API_KEY=your_api_key
```

4. **Set up the database**
```bash
npx prisma migrate dev
```

5. **Run it!**
```bash
npm run dev
```

Then open http://localhost:3000 and you should see the landing page!

## Cool Features I'm Proud Of

### The Dashboard
I designed it to give you everything at a glance - all your accounts, recent transactions, and budget progress. No need to dig through menus.

### Investment Tracking
You can track stocks and mutual funds, and the AI gives you insights on your portfolio. I even added a SIP calculator because I invest in SIPs myself.

### AI Chat
This was the most fun to build. You can literally chat with the AI about your finances and it gives you personalized advice based on your actual spending data.

### Receipt Scanner
I hate manual data entry, so I built this feature to extract transaction details from receipt photos. It's surprisingly accurate!

## Want to Contribute?

Feel free to fork the repo and submit PRs! I'm always open to improvements and new features.

## A Few Notes

- The app uses SQLite for local development but you should use PostgreSQL for production
- Make sure to never commit your `.env.local` file (it's in `.gitignore` already)
- The AI features require a Google AI API key - you can get one for free
- I'm still adding features, so expect updates!

## About Me

I'm Pratik, a developer who got tired of juggling multiple finance apps. So I built this one!

- GitHub: [@pratik-j-mahajan](https://github.com/pratik-j-mahajan)

---

Built this with Next.js, lots of coffee, and a genuine need to manage my money better! ☕💻

If you find it useful, give it a star! ⭐
