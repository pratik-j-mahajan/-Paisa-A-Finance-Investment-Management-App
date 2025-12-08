# Paisa+ - AI-Powered Finance & Investment Management Platform

An all-in-one AI-powered platform for personal finance management featuring expense tracking, budget planning, investment insights, and automated financial reporting with smart analytics.

![Platform Screenshot](https://github.com/user-attachments/assets/1bc50b85-b421-4122-8ba4-ae68b2b61432)

## Features

- 💰 **Expense Tracking** - Track income and expenses across multiple accounts
- 📊 **Budget Management** - Set and monitor monthly budgets with real-time alerts
- 📈 **Investment Tracking** - Monitor stocks and mutual fund investments
- 🤖 **AI Financial Advisor** - Get personalized financial advice powered by Google Gemini AI
- 📱 **Receipt Scanning** - Extract transaction details from receipts automatically
- 🔐 **Secure Authentication** - Powered by Clerk with multi-provider support
- 📧 **Email Notifications** - Budget alerts and transaction summaries via Resend
- 🎯 **Real-time Analytics** - Visual insights into spending patterns and portfolio performance

## Tech Stack

- **Framework**: Next.js 15 (App Router) with Turbopack
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Clerk
- **AI**: Google Gemini AI
- **Styling**: Tailwind CSS + Shadcn UI
- **Email**: Resend
- **Security**: ArcJet (Rate limiting & bot protection)
- **Analytics**: Google Analytics 4
- **Background Jobs**: Inngest

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database (or use Neon/Supabase)
- Clerk account for authentication
- Google AI API key (for AI features)

### Installation

1. Clone the repository:
```bash
git clone https://github.com/pratik-j-mahajan/-Paisa-A-Finance-Investment-Management-App.git
cd ai-finance-platform-main
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file with the following variables:

```bash
# Database
DATABASE_URL=postgresql://...
DIRECT_URL=postgresql://...

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_...
CLERK_SECRET_KEY=sk_test_...
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding

# Email (Resend)
RESEND_API_KEY=re_...

# Security (ArcJet)
ARCJET_KEY=ajkey_...

# Google Analytics (Optional)
NEXT_PUBLIC_GA_MEASUREMENT_ID=G-XXXXXXXXXX

# Google AI (for AI features)
GOOGLE_AI_API_KEY=...
```

4. Run database migrations:
```bash
npx prisma migrate dev
```

5. Start the development server:
```bash
npm run dev
```

6. Open [http://localhost:3000](http://localhost:3000) in your browser

## Environment Variables

See `env.local.sample` for a complete list of required environment variables.

## Features in Detail

### Dashboard
- Overview of all accounts and balances
- Recent transactions
- Budget progress tracking
- Quick actions for common tasks

### Investments
- Track stock and mutual fund investments
- Real-time portfolio valuation
- AI-powered portfolio insights
- SIP calculator and recommendations

### AI Financial Advisor
- Chat with AI for financial guidance
- Personalized recommendations based on your data
- Budget optimization suggestions
- Investment advice

### Learning Center
- Financial literacy resources
- Investment guides
- Budget planning tips

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

This project is licensed under the MIT License.

## Author

**Pratik J. Mahajan**
- GitHub: [@pratik-j-mahajan](https://github.com/pratik-j-mahajan)

---

Built with ❤️ using Next.js and modern web technologies
