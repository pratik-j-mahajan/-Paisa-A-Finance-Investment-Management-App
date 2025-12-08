"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { createInvestment } from "@/actions/investment";
import { toast } from "sonner";
import { Loader2, TrendingUp, TrendingDown } from "lucide-react";

const investmentSchema = z.object({
    amount: z.string().min(1, "Amount is required"),
});

export function InvestmentDialog({ stock, availableFunds, isOpen, onClose }) {
    const [isLoading, setIsLoading] = useState(false);

    const form = useForm({
        resolver: zodResolver(investmentSchema),
        defaultValues: {
            amount: "",
        },
    });

    const watchAmount = form.watch("amount");
    const quantity = watchAmount
        ? Math.floor(parseFloat(watchAmount) / stock.price)
        : 0;
    const totalCost = quantity * stock.price;

    const onSubmit = async (data) => {
        try {
            setIsLoading(true);

            const amount = parseFloat(data.amount);

            if (amount > availableFunds) {
                toast.error("Insufficient funds for this investment");
                return;
            }

            if (amount < stock.price) {
                toast.error(`Minimum investment is $${stock.price.toFixed(2)} (1 share)`);
                return;
            }

            const investmentData = {
                symbol: stock.symbol,
                companyName: stock.name,
                quantity: quantity,
                purchasePrice: stock.price.toFixed(2),
                totalAmount: totalCost.toFixed(2),
            };

            const result = await createInvestment(investmentData);

            if (result.success) {
                toast.success(
                    `Successfully invested $${totalCost.toFixed(2)} in ${stock.symbol}`
                );
                form.reset();
                onClose();
            }
        } catch (error) {
            toast.error(error.message || "Failed to create investment");
        } finally {
            setIsLoading(false);
        }
    };

    const isGainer = stock.changesPercentage > 0;

    return (
        <Dialog open={isOpen} onOpenChange={onClose}>
            <DialogContent className="sm:max-w-[500px]">
                <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                        Invest in {stock.symbol}
                        {isGainer ? (
                            <TrendingUp className="h-5 w-5 text-green-500" />
                        ) : (
                            <TrendingDown className="h-5 w-5 text-red-500" />
                        )}
                    </DialogTitle>
                    <DialogDescription>{stock.name}</DialogDescription>
                </DialogHeader>

                <div className="space-y-4 py-4">
                    {/* Stock Details */}
                    <div className="grid grid-cols-2 gap-4 p-4 bg-muted rounded-lg">
                        <div>
                            <p className="text-sm text-muted-foreground">Current Price</p>
                            <p className="text-lg font-semibold">${stock.price.toFixed(2)}</p>
                        </div>
                        <div>
                            <p className="text-sm text-muted-foreground">Today's Change</p>
                            <p
                                className={`text-lg font-semibold ${isGainer ? "text-green-500" : "text-red-500"
                                    }`}
                            >
                                {isGainer ? "+" : ""}
                                {stock.changesPercentage.toFixed(2)}%
                            </p>
                        </div>
                        <div className="col-span-2">
                            <p className="text-sm text-muted-foreground">Available Funds</p>
                            <p className="text-lg font-semibold text-green-500">
                                ${availableFunds.toFixed(2)}
                            </p>
                        </div>
                    </div>

                    {/* Investment Form */}
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                            <FormField
                                control={form.control}
                                name="amount"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormLabel>Investment Amount</FormLabel>
                                        <FormControl>
                                            <Input
                                                type="number"
                                                step="0.01"
                                                placeholder="Enter amount to invest"
                                                {...field}
                                                disabled={isLoading}
                                            />
                                        </FormControl>
                                        <FormMessage />
                                    </FormItem>
                                )}
                            />

                            {/* Calculation Display */}
                            {watchAmount && parseFloat(watchAmount) > 0 && (
                                <div className="p-4 bg-muted rounded-lg space-y-2">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Shares to buy:</span>
                                        <span className="font-semibold">{quantity}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-muted-foreground">Price per share:</span>
                                        <span className="font-semibold">${stock.price.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm pt-2 border-t">
                                        <span className="text-muted-foreground">Total cost:</span>
                                        <span className="font-semibold text-lg">
                                            ${totalCost.toFixed(2)}
                                        </span>
                                    </div>
                                    {totalCost > availableFunds && (
                                        <p className="text-xs text-red-500 mt-2">
                                            Insufficient funds. Reduce investment amount.
                                        </p>
                                    )}
                                </div>
                            )}

                            <div className="flex gap-3 pt-4">
                                <Button
                                    type="button"
                                    variant="outline"
                                    onClick={onClose}
                                    disabled={isLoading}
                                    className="flex-1"
                                >
                                    Cancel
                                </Button>
                                <Button
                                    type="submit"
                                    disabled={
                                        isLoading ||
                                        !watchAmount ||
                                        parseFloat(watchAmount) <= 0 ||
                                        totalCost > availableFunds ||
                                        quantity === 0
                                    }
                                    className="flex-1"
                                >
                                    {isLoading ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Investing...
                                        </>
                                    ) : (
                                        "Invest Now"
                                    )}
                                </Button>
                            </div>
                        </form>
                    </Form>
                </div>
            </DialogContent>
        </Dialog>
    );
}
