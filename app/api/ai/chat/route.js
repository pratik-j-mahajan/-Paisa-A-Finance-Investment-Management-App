import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function POST(req) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        const { message } = await req.json();

        // Fetch user context
        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
            include: {
                accounts: true,
                transactions: {
                    take: 5,
                    orderBy: { date: "desc" },
                },
                budgets: true,
            },
        });

        if (!user) {
            return NextResponse.json({ message: "User not found" }, { status: 404 });
        }

        // Construct context string
        const context = `
      User Name: ${user.name}
      Total Balance: ${user.accounts.reduce((acc, account) => acc + account.balance.toNumber(), 0)}
      Recent Transactions: ${user.transactions
                .map((t) => `${t.date.toISOString().split("T")[0]}: ${t.description} (${t.amount})`)
                .join(", ")}
      Budgets: ${user.budgets.map((b) => `${b.amount}`).join(", ")}
    `;

        // Initialize Gemini
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
      You are a helpful and professional AI Financial Advisor.
      Here is the user's financial context:
      ${context}

      User Question: ${message}

      Answer the user's question based on their financial data. Be concise, encouraging, and practical.
      If you don't have enough information, ask clarifying questions.
      Do not give specific investment advice (like "buy this stock"), but rather general financial guidance.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        return NextResponse.json({ message: text });
    } catch (error) {
        console.error("AI Chat Error:", error);
        return NextResponse.json(
            { message: "Sorry, I encountered an error processing your request." },
            { status: 500 }
        );
    }
}
