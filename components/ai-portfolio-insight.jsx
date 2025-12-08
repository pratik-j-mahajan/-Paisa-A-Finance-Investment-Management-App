"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, Sparkles, TrendingUp, AlertTriangle, CheckCircle } from "lucide-react";

export function AiPortfolioInsight() {
    const [insight, setInsight] = useState(null);
    const [loading, setLoading] = useState(false);

    const analyzePortfolio = async () => {
        setLoading(true);
        try {
            const response = await fetch("/api/ai/portfolio");
            if (!response.ok) throw new Error("Failed to analyze portfolio");
            const data = await response.json();
            setInsight(data);
        } catch (error) {
            console.error("Portfolio analysis error:", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle className="flex items-center gap-2 text-xl">
                    <Sparkles className="h-5 w-5 text-primary" />
                    AI Portfolio Analysis
                </CardTitle>
                {!insight && (
                    <Button onClick={analyzePortfolio} disabled={loading} size="sm">
                        {loading ? (
                            <>
                                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                Analyzing...
                            </>
                        ) : (
                            "Analyze My Portfolio"
                        )}
                    </Button>
                )}
            </CardHeader>
            <CardContent>
                {!insight ? (
                    <p className="text-muted-foreground text-sm">
                        Get personalized insights on your asset allocation and rebalancing recommendations powered by AI.
                    </p>
                ) : (
                    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2">
                                <TrendingUp className="h-4 w-4 text-green-500" />
                                Asset Allocation
                            </h3>
                            <p className="text-sm text-muted-foreground">{insight.allocationAnalysis}</p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2">
                                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                                Risk Assessment
                            </h3>
                            <p className="text-sm text-muted-foreground">{insight.riskAssessment}</p>
                        </div>

                        <div className="space-y-2">
                            <h3 className="font-semibold flex items-center gap-2">
                                <CheckCircle className="h-4 w-4 text-blue-500" />
                                Rebalancing Actions
                            </h3>
                            <ul className="list-disc list-inside text-sm text-muted-foreground space-y-1">
                                {insight.rebalancingActions.map((action, i) => (
                                    <li key={i}>{action}</li>
                                ))}
                            </ul>
                        </div>

                        <Button onClick={analyzePortfolio} variant="outline" size="sm" className="w-full mt-4">
                            Refresh Analysis
                        </Button>
                    </div>
                )}
            </CardContent>
        </Card>
    );
}
