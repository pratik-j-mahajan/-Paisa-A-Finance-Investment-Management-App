"use client";

import { useState, useEffect } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, ExternalLink } from "lucide-react";
import { getMarketCapStocks } from "@/lib/stock-api";
import { getExternalTradingUrl } from "@/lib/investment-utils";

export function MarketCapTabs() {
    const [activeTab, setActiveTab] = useState("large");
    const [stockData, setStockData] = useState({ gainers: [], losers: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadStocks(activeTab);
    }, [activeTab]);

    const loadStocks = async (capType) => {
        setLoading(true);
        try {
            const data = await getMarketCapStocks(capType);
            setStockData(data);
        } catch (error) {
            console.error("Error loading stocks:", error);
        } finally {
            setLoading(false);
        }
    };

    const handleStockClick = (symbol) => {
        const url = getExternalTradingUrl(symbol, "groww");
        window.open(url, "_blank");
    };

    const renderStockList = (stocks, isGainer) => (
        <div className="space-y-3">
            {stocks.map((stock) => (
                <div
                    key={stock.symbol}
                    className="flex items-center justify-between p-4 rounded-lg border hover:bg-black transition-all cursor-pointer group shadow-sm"
                    onClick={() => handleStockClick(stock.symbol)}
                >
                    <div className="flex-1">
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-foreground">{stock.symbol}</span>
                            <Badge variant="outline" className="text-xs">
                                ${(stock.marketCap / 1e9).toFixed(1)}B
                            </Badge>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                            {stock.name}
                        </p>
                    </div>
                    <div className="text-right ml-4">
                        <div className="font-semibold text-foreground">${stock.price.toFixed(2)}</div>
                        <div className={`flex items-center justify-end gap-1 text-sm ${isGainer ? 'text-green-600' : 'text-red-600'}`}>
                            {isGainer ? <ArrowUpRight className="h-3 w-3" /> : <ArrowDownRight className="h-3 w-3" />}
                            <span className="font-medium">{stock.changesPercentage.toFixed(2)}%</span>
                        </div>
                    </div>
                    <ExternalLink className="h-4 w-4 ml-2 text-muted-foreground" />
                </div>
            ))}
        </div>
    );

    return (
        <Card>
            <CardHeader>
                <CardTitle>Stock Market by Market Cap</CardTitle>
                <p className="text-sm text-muted-foreground">
                    Click on any stock to view on trading platform
                </p>
            </CardHeader>
            <CardContent>
                <Tabs value={activeTab} onValueChange={setActiveTab}>
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="large">Large Cap</TabsTrigger>
                        <TabsTrigger value="mid">Mid Cap</TabsTrigger>
                        <TabsTrigger value="small">Small Cap</TabsTrigger>
                    </TabsList>

                    {["large", "mid", "small"].map((capType) => (
                        <TabsContent key={capType} value={capType} className="space-y-6 mt-6">
                            {loading ? (
                                <div className="text-center py-8 text-muted-foreground">Loading...</div>
                            ) : (
                                <div className="grid gap-6 md:grid-cols-2">
                                    {/* Gainers */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <TrendingUp className="h-5 w-5 text-green-500" />
                                            <h3 className="font-semibold text-lg">Top 5 Gainers</h3>
                                        </div>
                                        {renderStockList(stockData.gainers, true)}
                                    </div>

                                    {/* Losers */}
                                    <div>
                                        <div className="flex items-center gap-2 mb-4">
                                            <TrendingDown className="h-5 w-5 text-red-500" />
                                            <h3 className="font-semibold text-lg">Top 5 Losers</h3>
                                        </div>
                                        {renderStockList(stockData.losers, false)}
                                    </div>
                                </div>
                            )}
                        </TabsContent>
                    ))}
                </Tabs>
            </CardContent>
        </Card>
    );
}
