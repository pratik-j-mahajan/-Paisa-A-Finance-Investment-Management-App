"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, DollarSign, ArrowUpRight, ArrowDownRight } from "lucide-react";
import { InvestmentDialog } from "./investment-dialog";

export function StockMarketCard({ marketData, availableFunds }) {
    const [selectedStock, setSelectedStock] = useState(null);
    const [isDialogOpen, setIsDialogOpen] = useState(false);

    const handleStockClick = (stock) => {
        setSelectedStock(stock);
        setIsDialogOpen(true);
    };

    return (
        <>
            <Card className="col-span-full">
                <CardHeader>
                    <div className="flex items-center justify-between">
                        <CardTitle className="text-xl font-semibold">
                            Investment Opportunities
                        </CardTitle>
                        <div className="flex items-center gap-2 text-sm">
                            <DollarSign className="h-4 w-4 text-green-500" />
                            <span className="text-muted-foreground">Available:</span>
                            <span className="font-semibold text-green-500">
                                ${availableFunds.toFixed(2)}
                            </span>
                        </div>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">
                        Click on any stock to invest your available funds
                    </p>
                </CardHeader>
                <CardContent>
                    <div className="grid gap-6 md:grid-cols-2">
                        {/* Top Gainers */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <TrendingUp className="h-5 w-5 text-green-500" />
                                <h3 className="font-semibold text-lg">Top 5 Gainers</h3>
                            </div>
                            <div className="space-y-3">
                                {marketData.gainers.map((stock) => (
                                    <div
                                        key={stock.symbol}
                                        onClick={() => handleStockClick(stock)}
                                        className="flex items-center justify-between p-3 rounded-lg border hover:bg-black hover:shadow-md transition-all cursor-pointer group"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-sm">
                                                    {stock.symbol}
                                                </span>
                                                <Badge variant="outline" className="text-xs">
                                                    Stock
                                                </Badge>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                                                {stock.name}
                                            </p>
                                        </div>
                                        <div className="text-right ml-4">
                                            <div className="font-semibold">
                                                ${stock.price.toFixed(2)}
                                            </div>
                                            <div className="flex items-center justify-end gap-1 text-green-500 text-sm">
                                                <ArrowUpRight className="h-3 w-3" />
                                                <span className="font-medium">
                                                    {stock.changesPercentage.toFixed(2)}%
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Top Losers */}
                        <div>
                            <div className="flex items-center gap-2 mb-4">
                                <TrendingDown className="h-5 w-5 text-red-500" />
                                <h3 className="font-semibold text-lg">Top 5 Losers</h3>
                            </div>
                            <div className="space-y-3">
                                {marketData.losers.map((stock) => (
                                    <div
                                        key={stock.symbol}
                                        onClick={() => handleStockClick(stock)}
                                        className="flex items-center justify-between p-3 rounded-lg border hover:bg-black hover:shadow-md transition-all cursor-pointer group"
                                    >
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2">
                                                <span className="font-semibold text-sm">
                                                    {stock.symbol}
                                                </span>
                                                <Badge variant="outline" className="text-xs">
                                                    Stock
                                                </Badge>
                                            </div>
                                            <p className="text-xs text-muted-foreground mt-1 line-clamp-1">
                                                {stock.name}
                                            </p>
                                        </div>
                                        <div className="text-right ml-4">
                                            <div className="font-semibold">
                                                ${stock.price.toFixed(2)}
                                            </div>
                                            <div className="flex items-center justify-end gap-1 text-red-500 text-sm">
                                                <ArrowDownRight className="h-3 w-3" />
                                                <span className="font-medium">
                                                    {stock.changesPercentage.toFixed(2)}%
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {selectedStock && (
                <InvestmentDialog
                    stock={selectedStock}
                    availableFunds={availableFunds}
                    isOpen={isDialogOpen}
                    onClose={() => setIsDialogOpen(false)}
                />
            )}
        </>
    );
}
