import { Suspense } from "react";
import { getAllocatedFunds, getTopSIPOptions } from "@/actions/investment";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, Wallet, TrendingUp } from "lucide-react";
import { MarketCapTabs } from "@/components/market-cap-tabs";
import { SIPCalculator } from "@/components/sip-calculator";
import { SIPOptionsCard } from "@/components/sip-options-card";
import { AiPortfolioInsight } from "@/components/ai-portfolio-insight";

export default async function InvestmentsPage() {
    const [fundsData, sipOptions] = await Promise.all([
        getAllocatedFunds(),
        getTopSIPOptions(),
    ]);

    return (
        <div className="space-y-8">
            {/* Page Header */}
            <div>
                <h1 className="text-3xl font-bold">Investments</h1>
                <p className="text-muted-foreground mt-1">
                    Explore stocks and SIP opportunities with your allocated funds
                </p>
            </div>

            {/* Allocated Funds Display */}
            <Card className="bg-gradient-to-br from-primary/10 to-transparent border-primary/20">
                <CardHeader>
                    <CardTitle className="text-lg flex items-center gap-2">
                        <Wallet className="h-5 w-5 text-primary" />
                        Allocated Investment Funds
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">Available for Investment</p>
                            <p className="text-4xl font-bold text-primary mt-1">
                                ₹{fundsData.allocatedFunds.toLocaleString()}
                            </p>
                        </div>
                        <div className="text-right">
                            <p className="text-sm text-muted-foreground">Account Balance</p>
                            <p className="text-2xl font-semibold mt-1">
                                ₹{fundsData.accountBalance.toLocaleString()}
                            </p>
                        </div>
                    </div>
                    {fundsData.allocatedFunds === 0 && (
                        <p className="text-sm text-muted-foreground mt-4 p-3 bg-muted rounded-lg">
                            💡 Allocate funds from your dashboard to start investing
                        </p>
                    )}
                </CardContent>
            </Card>

            {/* AI Portfolio Insight */}
            <AiPortfolioInsight />

            {/* Section 1: Stock Market by Market Cap */}
            <div className="space-y-4">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <TrendingUp className="h-6 w-6" />
                        Stock Market
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                        Browse stocks by market capitalization and invest on external platforms
                    </p>
                </div>
                <MarketCapTabs />
            </div>

            {/* Section 2: SIP Investment */}
            <div className="space-y-4">
                <div>
                    <h2 className="text-2xl font-bold flex items-center gap-2">
                        <DollarSign className="h-6 w-6" />
                        SIP Investment
                    </h2>
                    <p className="text-sm text-muted-foreground mt-1">
                        Calculate returns and explore top performing mutual funds
                    </p>
                </div>

                <div className="grid gap-6 lg:grid-cols-2">
                    {/* SIP Calculator */}
                    <SIPCalculator />

                    {/* Top SIP Options */}
                    <SIPOptionsCard sipOptions={sipOptions} />
                </div>
            </div>
        </div>
    );
}
