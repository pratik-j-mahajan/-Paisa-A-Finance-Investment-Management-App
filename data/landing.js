import {
  BarChart3,
  Receipt,
  PieChart,
  CreditCard,
  Globe,
  Zap,
} from "lucide-react";

// Stats Data
export const statsData = [
  {
    value: "1000+",
    label: "Transactions Tracked",
  },
  {
    value: "50+",
    label: "Active Users",
  },
  {
    value: "99%",
    label: "Accuracy",
  },
  {
    value: "24/7",
    label: "Support",
  },
];

// Features Data
export const featuresData = [
  {
    icon: <BarChart3 className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "Advanced Analytics",
    description:
      "Get detailed insights into your spending patterns with powerful analytics",
  },
  {
    icon: <Receipt className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "Smart Receipt Scanner",
    description:
      "Extract key details from receipts to speed up your workflow",
  },
  {
    icon: <PieChart className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "Budget Planning",
    description: "Create and manage budgets with intelligent recommendations",
  },
  {
    icon: <CreditCard className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "Multi-Account Support",
    description: "Manage multiple accounts and credit cards in one place",
  },
  {
    icon: <Globe className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "Investment Tracking",
    description: "Track your stocks and mutual fund investments in real-time",
  },
  {
    icon: <Zap className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "AI Financial Advisor",
    description: "Get personalized financial advice powered by AI",
  },
];

// How It Works Data
export const howItWorksData = [
  {
    icon: <CreditCard className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "1. Create Your Account",
    description:
      "Get started in minutes with our simple and secure sign-up process",
  },
  {
    icon: <BarChart3 className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "2. Track Your Spending",
    description:
      "Automatically categorize and track your transactions in real-time",
  },
  {
    icon: <PieChart className="h-8 w-8 text-gray-500 dark:text-gray-300" />,
    title: "3. Get Insights",
    description:
      "Receive insights and recommendations to optimize your finances",
  },
];

// Testimonials Data
export const testimonialsData = [
  {
    name: "Pratik Mahajan",
    role: "Developer & Creator",
    image: "https://randomuser.me/api/portraits/men/75.jpg",
    quote:
      "Built Paisa+ to solve my own finance tracking problems. The AI insights help me make better investment decisions every day.",
  },
  {
    name: "Piyush Khunte",
    role: "Early Tester",
    image: "https://randomuser.me/api/portraits/men/76.jpg",
    quote:
      "The receipt scanning feature is incredibly accurate. Saves me so much time on expense tracking for my freelance work.",
  },
  {
    name: "Vaibhav Pandey",
    role: "Beta User",
    image: "https://randomuser.me/api/portraits/men/74.jpg",
    quote:
      "Love the investment tracking feature. Being able to see all my stocks and mutual funds in one place is a game changer.",
  },
  {
    name: "Om Babde",
    role: "Tech Enthusiast",
    image: "https://randomuser.me/api/portraits/men/78.jpg",
    quote:
      "The AI financial advisor gives surprisingly good recommendations. It's like having a personal finance expert in my pocket.",
  },
];
