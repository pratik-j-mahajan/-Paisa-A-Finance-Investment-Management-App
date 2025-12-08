"use server";

import { db } from "@/lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { revalidatePath } from "next/cache";
import { getTopGainers, getTopLosers, getStockQuote } from "@/lib/stock-api";

const serializeDecimal = (obj) => {
    const serialized = { ...obj };
    if (obj.balance) {
        serialized.balance = obj.balance.toNumber();
    }
    if (obj.amount) {
        serialized.amount = obj.amount.toNumber();
    }
    if (obj.purchasePrice) {
        serialized.purchasePrice = obj.purchasePrice.toNumber();
    }
    if (obj.totalAmount) {
        serialized.totalAmount = obj.totalAmount.toNumber();
    }
    return serialized;
};

/**
 * Calculate available funds for investment
 * Formula: Total Account Balance - (Pending Expenses + Budget Buffer)
 */
export async function getAvailableInvestmentFunds() {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) {
            throw new Error("User not found");
        }

        // Get default account
        const defaultAccount = await db.account.findFirst({
            where: { userId: user.id, isDefault: true },
        });

        if (!defaultAccount) {
            return { availableFunds: 0, accountBalance: 0 };
        }

        // Get total income and expenses for current month
        const currentDate = new Date();
        const firstDayOfMonth = new Date(
            currentDate.getFullYear(),
            currentDate.getMonth(),
            1
        );

        const transactions = await db.transaction.findMany({
            where: {
                userId: user.id,
                accountId: defaultAccount.id,
                date: {
                    gte: firstDayOfMonth,
                },
            },
        });

        const totalIncome = transactions
            .filter((t) => t.type === "INCOME")
            .reduce((sum, t) => sum + t.amount.toNumber(), 0);

        const totalExpenses = transactions
            .filter((t) => t.type === "EXPENSE")
            .reduce((sum, t) => sum + t.amount.toNumber(), 0);

        // Get budget
        const budget = await db.budget.findUnique({
            where: { userId: user.id },
        });

        const budgetAmount = budget ? budget.amount.toNumber() : 0;

        // Calculate available funds
        // Available = Current Balance - (Budget - Already Spent)
        const accountBalance = defaultAccount.balance.toNumber();
        const remainingBudget = Math.max(0, budgetAmount - totalExpenses);
        const availableFunds = Math.max(0, accountBalance - remainingBudget);

        return {
            availableFunds: parseFloat(availableFunds.toFixed(2)),
            accountBalance: parseFloat(accountBalance.toFixed(2)),
            totalIncome: parseFloat(totalIncome.toFixed(2)),
            totalExpenses: parseFloat(totalExpenses.toFixed(2)),
            budgetAmount: parseFloat(budgetAmount.toFixed(2)),
        };
    } catch (error) {
        console.error("Error calculating available funds:", error);
        throw new Error(error.message);
    }
}

/**
 * Get market data (top gainers and losers)
 */
export async function getMarketData() {
    try {
        const [gainers, losers] = await Promise.all([
            getTopGainers(),
            getTopLosers(),
        ]);

        return {
            gainers,
            losers,
        };
    } catch (error) {
        console.error("Error fetching market data:", error);
        throw new Error("Failed to fetch market data");
    }
}

/**
 * Create a new investment
 */
export async function createInvestment(data) {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) {
            throw new Error("User not found");
        }

        // Get default account
        const defaultAccount = await db.account.findFirst({
            where: { userId: user.id, isDefault: true },
        });

        if (!defaultAccount) {
            throw new Error("No default account found");
        }

        // Validate available funds
        const { availableFunds } = await getAvailableInvestmentFunds();
        const investmentAmount = parseFloat(data.totalAmount);

        if (investmentAmount > availableFunds) {
            throw new Error("Insufficient funds for investment");
        }

        // Get current stock price to verify
        const quote = await getStockQuote(data.symbol);
        if (!quote) {
            throw new Error("Unable to fetch stock price");
        }

        // Create investment record
        const investment = await db.investment.create({
            data: {
                symbol: data.symbol,
                companyName: data.companyName,
                quantity: parseInt(data.quantity),
                purchasePrice: parseFloat(data.purchasePrice),
                totalAmount: investmentAmount,
                userId: user.id,
                accountId: defaultAccount.id,
            },
        });

        // Update account balance (deduct investment amount)
        await db.account.update({
            where: { id: defaultAccount.id },
            data: {
                balance: {
                    decrement: investmentAmount,
                },
            },
        });

        revalidatePath("/dashboard");
        revalidatePath("/investments");

        return {
            success: true,
            data: serializeDecimal(investment),
        };
    } catch (error) {
        console.error("Error creating investment:", error);
        throw new Error(error.message);
    }
}

/**
 * Get user's investment portfolio
 */
export async function getUserInvestments() {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) {
            throw new Error("User not found");
        }

        const investments = await db.investment.findMany({
            where: { userId: user.id },
            orderBy: { purchaseDate: "desc" },
            include: {
                account: {
                    select: {
                        name: true,
                    },
                },
            },
        });

        // Get current prices for all investments
        const investmentsWithCurrentValue = await Promise.all(
            investments.map(async (investment) => {
                const quote = await getStockQuote(investment.symbol);
                const currentPrice = quote ? quote.price : investment.purchasePrice.toNumber();
                const currentValue = currentPrice * investment.quantity;
                const gainLoss = currentValue - investment.totalAmount.toNumber();
                const gainLossPercentage =
                    (gainLoss / investment.totalAmount.toNumber()) * 100;

                return {
                    ...serializeDecimal(investment),
                    currentPrice,
                    currentValue: parseFloat(currentValue.toFixed(2)),
                    gainLoss: parseFloat(gainLoss.toFixed(2)),
                    gainLossPercentage: parseFloat(gainLossPercentage.toFixed(2)),
                };
            })
        );

        return investmentsWithCurrentValue;
    } catch (error) {
        console.error("Error fetching user investments:", error);
        throw new Error(error.message);
    }
}

/**
 * Get investment summary/statistics
 */
export async function getInvestmentSummary() {
    try {
        const investments = await getUserInvestments();

        const totalInvested = investments.reduce(
            (sum, inv) => sum + inv.totalAmount,
            0
        );
        const totalCurrentValue = investments.reduce(
            (sum, inv) => sum + inv.currentValue,
            0
        );
        const totalGainLoss = totalCurrentValue - totalInvested;
        const totalGainLossPercentage =
            totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;

        return {
            totalInvested: parseFloat(totalInvested.toFixed(2)),
            totalCurrentValue: parseFloat(totalCurrentValue.toFixed(2)),
            totalGainLoss: parseFloat(totalGainLoss.toFixed(2)),
            totalGainLossPercentage: parseFloat(totalGainLossPercentage.toFixed(2)),
            investmentCount: investments.length,
        };
    } catch (error) {
        console.error("Error calculating investment summary:", error);
        return {
            totalInvested: 0,
            totalCurrentValue: 0,
            totalGainLoss: 0,
            totalGainLossPercentage: 0,
            investmentCount: 0,
        };
    }
}

/**
 * Allocate funds for investment
 */
export async function allocateFundsForInvestment(amount) {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) {
            throw new Error("User not found");
        }

        const defaultAccount = await db.account.findFirst({
            where: { userId: user.id, isDefault: true },
        });

        if (!defaultAccount) {
            throw new Error("No default account found");
        }

        const allocationAmount = parseFloat(amount);
        const accountBalance = defaultAccount.balance.toNumber();

        if (allocationAmount > accountBalance) {
            throw new Error("Insufficient balance to allocate");
        }

        // Update allocated amount
        await db.account.update({
            where: { id: defaultAccount.id },
            data: {
                allocatedForInvestment: allocationAmount,
            },
        });

        revalidatePath("/dashboard");
        revalidatePath("/investments");

        return {
            success: true,
            allocatedAmount: allocationAmount,
        };
    } catch (error) {
        console.error("Error allocating funds:", error);
        throw new Error(error.message);
    }
}

/**
 * Get allocated investment funds
 */
export async function getAllocatedFunds() {
    try {
        const { userId } = await auth();
        if (!userId) throw new Error("Unauthorized");

        const user = await db.user.findUnique({
            where: { clerkUserId: userId },
        });

        if (!user) {
            return { allocatedFunds: 0 };
        }

        const defaultAccount = await db.account.findFirst({
            where: { userId: user.id, isDefault: true },
        });

        if (!defaultAccount) {
            return { allocatedFunds: 0 };
        }

        return {
            allocatedFunds: parseFloat(defaultAccount.allocatedForInvestment.toNumber().toFixed(2)),
            accountBalance: parseFloat(defaultAccount.balance.toNumber().toFixed(2)),
        };
    } catch (error) {
        console.error("Error getting allocated funds:", error);
        return { allocatedFunds: 0, accountBalance: 0 };
    }
}


/**
 * Get top SIP options (mock data for now)
 */
export async function getTopSIPOptions() {
    // In production, this would fetch from a mutual fund API
    return [
        {
            fundName: "Axis Bluechip Fund",
            fundCode: "AXIS001",
            category: "Large Cap",
            riskLevel: "Medium",
            returns1Y: 18.5,
            returns3Y: 22.3,
            returns5Y: 19.8,
            minInvestment: 500,
            expenseRatio: 0.45,
        },
        {
            fundName: "Mirae Asset Emerging Bluechip",
            fundCode: "MIRAE002",
            category: "Large & Mid Cap",
            riskLevel: "Medium-High",
            returns1Y: 21.2,
            returns3Y: 25.6,
            returns5Y: 23.4,
            minInvestment: 1000,
            expenseRatio: 0.68,
        },
        {
            fundName: "Parag Parikh Flexi Cap",
            fundCode: "PPFAS003",
            category: "Flexi Cap",
            riskLevel: "Medium",
            returns1Y: 19.8,
            returns3Y: 24.1,
            returns5Y: 21.7,
            minInvestment: 1000,
            expenseRatio: 0.72,
        },
        {
            fundName: "SBI Small Cap Fund",
            fundCode: "SBI004",
            category: "Small Cap",
            riskLevel: "High",
            returns1Y: 24.5,
            returns3Y: 28.9,
            returns5Y: 26.2,
            minInvestment: 500,
            expenseRatio: 0.85,
        },
        {
            fundName: "HDFC Balanced Advantage",
            fundCode: "HDFC005",
            category: "Hybrid",
            riskLevel: "Low-Medium",
            returns1Y: 15.3,
            returns3Y: 18.7,
            returns5Y: 16.9,
            minInvestment: 500,
            expenseRatio: 0.52,
        },
    ];
}
