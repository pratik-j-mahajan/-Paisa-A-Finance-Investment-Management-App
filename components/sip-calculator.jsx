"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Calculator } from "lucide-react";
import { calculateSIP } from "@/lib/investment-utils";

export function SIPCalculator() {
    const [monthlyInvestment, setMonthlyInvestment] = useState(5000);
    const [returnRate, setReturnRate] = useState(12);
    const [years, setYears] = useState(10);
    const [result, setResult] = useState(null);

    const handleCalculate = () => {
        const sipResult = calculateSIP(monthlyInvestment, returnRate, years);
        setResult(sipResult);
    };

    // Auto-calculate on value change
    useState(() => {
        handleCalculate();
    }, [monthlyInvestment, returnRate, years]);

    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Calculator className="h-5 w-5" />
                    SIP Calculator
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                    Calculate your potential returns from systematic investment
                </p>
            </CardHeader>
            <CardContent>
                <div className="space-y-6">
                    {/* Monthly Investment */}
                    <div className="space-y-2">
                        <Label>Monthly Investment</Label>
                        <div className="flex items-center gap-4">
                            <Input
                                type="number"
                                value={monthlyInvestment}
                                onChange={(e) => {
                                    setMonthlyInvestment(Number(e.target.value));
                                    handleCalculate();
                                }}
                                className="flex-1"
                            />
                            <span className="text-sm text-muted-foreground min-w-[80px]">
                                ₹{monthlyInvestment.toLocaleString()}
                            </span>
                        </div>
                    </div>

                    {/* Expected Return Rate */}
                    <div className="space-y-2">
                        <Label>Expected Return Rate (% p.a.)</Label>
                        <div className="space-y-2">
                            <Slider
                                value={[returnRate]}
                                onValueChange={(value) => {
                                    setReturnRate(value[0]);
                                    handleCalculate();
                                }}
                                min={1}
                                max={30}
                                step={0.5}
                                className="w-full"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>1%</span>
                                <span className="font-semibold text-foreground">{returnRate}%</span>
                                <span>30%</span>
                            </div>
                        </div>
                    </div>

                    {/* Investment Period */}
                    <div className="space-y-2">
                        <Label>Investment Period (Years)</Label>
                        <div className="space-y-2">
                            <Slider
                                value={[years]}
                                onValueChange={(value) => {
                                    setYears(value[0]);
                                    handleCalculate();
                                }}
                                min={1}
                                max={30}
                                step={1}
                                className="w-full"
                            />
                            <div className="flex justify-between text-sm text-muted-foreground">
                                <span>1 year</span>
                                <span className="font-semibold text-foreground">{years} years</span>
                                <span>30 years</span>
                            </div>
                        </div>
                    </div>

                    {/* Results */}
                    {result && (
                        <div className="space-y-3 pt-4 border-t">
                            <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-muted rounded-lg">
                                    <p className="text-sm text-muted-foreground">Total Invested</p>
                                    <p className="text-2xl font-bold mt-1">
                                        ₹{result.totalInvested.toLocaleString()}
                                    </p>
                                </div>
                                <div className="p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
                                    <p className="text-sm text-green-700 dark:text-green-400">Returns</p>
                                    <p className="text-2xl font-bold text-green-700 dark:text-green-400 mt-1">
                                        ₹{result.returns.toLocaleString()}
                                    </p>
                                </div>
                            </div>
                            <div className="p-4 bg-primary/10 border border-primary/20 rounded-lg">
                                <p className="text-sm text-muted-foreground">Future Value</p>
                                <p className="text-3xl font-bold text-primary mt-1">
                                    ₹{result.futureValue.toLocaleString()}
                                </p>
                                <p className="text-sm text-muted-foreground mt-1">
                                    {result.returnsPercentage.toFixed(2)}% total returns
                                </p>
                            </div>
                        </div>
                    )}
                </div>
            </CardContent>
        </Card>
    );
}
