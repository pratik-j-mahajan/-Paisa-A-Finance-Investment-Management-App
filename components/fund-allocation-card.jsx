"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { DollarSign, TrendingUp } from "lucide-react";
import { allocateFundsForInvestment } from "@/actions/investment";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

const allocationSchema = z.object({
    amount: z.string().min(1, "Amount is required"),
});

export function FundAllocationCard({ accountBalance, currentAllocation }) {
    const [isAllocating, setIsAllocating] = useState(false);
    const router = useRouter();

    const { register, handleSubmit, setValue, formState: { errors } } = useForm({
        resolver: zodResolver(allocationSchema),
        defaultValues: {
            amount: currentAllocation?.toString() || "",
        },
    });

    const quickAmounts = [1000, 5000, 10000, 25000];

    const onSubmit = async (data) => {
        try {
            setIsAllocating(true);
            const amount = parseFloat(data.amount);

            if (amount > (accountBalance || 0)) {
                toast.error("Insufficient balance");
                return;
            }

            if (amount < 0) {
                toast.error("Amount must be positive");
                return;
            }

            await allocateFundsForInvestment(amount);
            toast.success(`₹${amount.toLocaleString()} allocated for investment`);
            router.refresh();
        } catch (error) {
            toast.error(error.message || "Failed to allocate funds");
        } finally {
            setIsAllocating(false);
        }
    };

    return (
        <Card className="border-2 border-dashed border-primary/20 bg-gradient-to-br from-primary/5 to-transparent">
            <CardHeader>
                <div className="flex items-center justify-between">
                    <CardTitle className="text-lg font-semibold flex items-center gap-2">
                        <TrendingUp className="h-5 w-5 text-primary" />
                        Allocate Funds for Investment
                    </CardTitle>
                </div>
                <p className="text-sm text-muted-foreground mt-1">
                    Set aside money for stock and SIP investments
                </p>
            </CardHeader>
            <CardContent>
                <div className="space-y-4">
                    {/* Account Balance Display */}
                    <div className="flex items-center justify-between p-3 bg-muted rounded-lg">
                        <span className="text-sm text-muted-foreground">Available Balance</span>
                        <span className="text-lg font-semibold">₹{(accountBalance || 0).toLocaleString()}</span>
                    </div>

                    {/* Current Allocation */}
                    {currentAllocation > 0 && (
                        <div className="flex items-center justify-between p-3 bg-green-500/10 border border-green-500/20 rounded-lg">
                            <span className="text-sm text-green-700 dark:text-green-400">Currently Allocated</span>
                            <span className="text-lg font-semibold text-green-700 dark:text-green-400">
                                ₹{(currentAllocation || 0).toLocaleString()}
                            </span>
                        </div>
                    )}

                    {/* Allocation Form */}
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                        <div>
                            <div className="relative">
                                <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                                <Input
                                    type="number"
                                    step="100"
                                    placeholder="Enter amount to allocate"
                                    className="pl-10"
                                    {...register("amount")}
                                    disabled={isAllocating}
                                />
                            </div>
                            {errors.amount && (
                                <p className="text-sm text-red-500 mt-1">{errors.amount.message}</p>
                            )}
                        </div>

                        {/* Quick Amount Buttons */}
                        <div className="grid grid-cols-4 gap-2">
                            {quickAmounts.map((amount) => (
                                <Button
                                    key={amount}
                                    type="button"
                                    variant="outline"
                                    size="sm"
                                    onClick={() => setValue("amount", amount.toString())}
                                    disabled={isAllocating || amount > (accountBalance || 0)}
                                    className="text-xs"
                                >
                                    ₹{amount >= 1000 ? `${amount / 1000}K` : amount}
                                </Button>
                            ))}
                        </div>

                        {/* Submit Button */}
                        <Button
                            type="submit"
                            className="w-full"
                            disabled={isAllocating}
                        >
                            {isAllocating ? "Allocating..." : "Allocate Funds"}
                        </Button>
                    </form>

                    {/* Info Text */}
                    <p className="text-xs text-muted-foreground text-center">
                        Allocated funds will be available on the investments page
                    </p>
                </div>
            </CardContent>
        </Card>
    );
}
