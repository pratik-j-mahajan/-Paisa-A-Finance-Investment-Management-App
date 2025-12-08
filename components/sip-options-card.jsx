"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, ExternalLink, Shield } from "lucide-react";

export function SIPOptionsCard({ sipOptions }) {
    const handleInvest = (fundCode) => {
        // Redirect to mutual fund platform
        const url = `https://groww.in/mutual-funds/${fundCode.toLowerCase()}`;
        window.open(url, "_blank");
    };

    const getRiskColor = (risk) => {
        const colors = {
            "Low": "text-green-600 bg-green-100 dark:bg-green-900/30",
            "Low-Medium": "text-yellow-600 bg-yellow-100 dark:bg-yellow-900/30",
            "Medium": "text-orange-600 bg-orange-100 dark:bg-orange-900/30",
            "Medium-High": "text-red-600 bg-red-100 dark:bg-red-900/30",
            "High": "text-red-700 bg-red-200 dark:bg-red-900/50",
        };
        return colors[risk] || colors["Medium"];
    };

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <TrendingUp className="h-5 w-5 text-green-500" />
                    Top 5 SIP Funds by ROI
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Best performing mutual funds for systematic investment
                </p>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {sipOptions.map((fund, index) => (
                        <div
                            key={fund.fundCode}
                            className="p-4 rounded-lg border hover:shadow-md transition-all"
                        >
                            <div className="flex items-start justify-between mb-3">
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="font-semibold">{fund.fundName}</span>
                                        <Badge variant="outline" className="text-xs">
                                            #{index + 1}
                                        </Badge>
                                    </div>
                                    <div className="flex items-center gap-2 mt-2">
                                        <Badge variant="secondary" className="text-xs">
                                            {fund.category}
                                        </Badge>
                                        <Badge className={`text-xs ${getRiskColor(fund.riskLevel)}`}>
                                            <Shield className="h-3 w-3 mr-1" />
                                            {fund.riskLevel}
                                        </Badge>
                                    </div>
                                </div>
                            </div>

                            {/* Returns */}
                            <div className="grid grid-cols-3 gap-3 mb-3">
                                <div className="text-center p-2 bg-muted rounded">
                                    <p className="text-xs text-muted-foreground">1Y</p>
                                    <p className="font-semibold text-green-600">{fund.returns1Y}%</p>
                                </div>
                                <div className="text-center p-2 bg-muted rounded">
                                    <p className="text-xs text-muted-foreground">3Y</p>
                                    <p className="font-semibold text-green-600">{fund.returns3Y}%</p>
                                </div>
                                <div className="text-center p-2 bg-muted rounded">
                                    <p className="text-xs text-muted-foreground">5Y</p>
                                    <p className="font-semibold text-green-600">{fund.returns5Y}%</p>
                                </div>
                            </div>

                            {/* Details */}
                            <div className="flex items-center justify-between text-sm mb-3">
                                <span className="text-muted-foreground">Min Investment:</span>
                                <span className="font-medium">₹{fund.minInvestment}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm mb-3">
                                <span className="text-muted-foreground">Expense Ratio:</span>
                                <span className="font-medium">{fund.expenseRatio}%</span>
                            </div>

                            {/* Invest Button */}
                            <Button
                                onClick={() => handleInvest(fund.fundCode)}
                                className="w-full"
                                variant="default"
                            >
                                <ExternalLink className="h-4 w-4 mr-2" />
                                Invest Now
                            </Button>
                        </div>
                    ))}
                </div>
            </CardContent>
        </Card>
    );
}
