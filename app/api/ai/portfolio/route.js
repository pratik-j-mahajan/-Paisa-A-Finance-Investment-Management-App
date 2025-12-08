import { GoogleGenerativeAI } from "@google/generative-ai";
import { auth } from "@clerk/nextjs/server";
import { db } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET(req) {
    try {
        const { userId } = await auth();
        if (!userId) {
            return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
        }

        // Fetch user's investments
        const investments = await db.investment.findMany({
            where: { userId },
        });

        const sipInvestments = await db.sIPInvestment.findMany({
            where: { userId },
        });

        if (investments.length === 0 && sipInvestments.length === 0) {
            return NextResponse.json({
                allocationAnalysis: "No investments found. Start investing to get insights.",
                riskAssessment: "N/A",
                rebalancingActions: ["Add investments to your portfolio."],
            });
        }

        // Construct portfolio context
        const portfolioContext = `
      Stocks: ${investments
                .map((inv) => `${inv.symbol} (${inv.quantity} shares @ ${inv.purchasePrice})`)
                .join(", ")}
      
      SIPs: ${sipInvestments
                .map((sip) => `${sip.fundName} (${sip.monthlyAmount}/month, ${sip.category})`)
                .join(", ")}
    `;

        // Initialize Gemini
        const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

        const prompt = `
      Analyze this investment portfolio and provide insights in JSON format.
      Portfolio:
      ${portfolioContext}

      Output JSON format:
      {
        "allocationAnalysis": "Brief analysis of asset allocation (e.g., heavy on tech stocks, good mix of equity/debt)",
        "riskAssessment": "Assessment of risk level (Low/Medium/High) and why",
        "rebalancingActions": ["Action 1", "Action 2", "Action 3"] (3 specific recommendations)
      }
      Only return the JSON object.
    `;

        const result = await model.generateContent(prompt);
        const response = await result.response;
        const text = response.text();

        // Clean up JSON
        const cleanedText = text.replace(/```json/g, "").replace(/```/g, "").trim();

        return NextResponse.json(JSON.parse(cleanedText));
    } catch (error) {
        console.error("Portfolio Analysis Error:", error);
        return NextResponse.json(
            { message: "Failed to analyze portfolio" },
            { status: 500 }
        );
    }
}
