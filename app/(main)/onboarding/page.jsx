"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { createUser } from "@/actions/user";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Loader2, CheckCircle2, AlertCircle } from "lucide-react";

export default function OnboardingPage() {
    const router = useRouter();
    const { user, isLoaded } = useUser();
    const [status, setStatus] = useState("loading"); // loading, success, error
    const [error, setError] = useState(null);

    useEffect(() => {
        const setupUser = async () => {
            if (!isLoaded) return;

            if (!user) {
                router.push("/sign-in");
                return;
            }

            try {
                const result = await createUser();

                if (result.success) {
                    setStatus("success");

                    // Redirect to dashboard after a brief delay
                    setTimeout(() => {
                        router.push("/dashboard");
                    }, 1500);
                } else {
                    setStatus("error");
                    setError(result.error || "Failed to create user account");
                }
            } catch (err) {
                setStatus("error");
                setError(err.message || "An unexpected error occurred");
            }
        };

        setupUser();
    }, [isLoaded, user, router]);

    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900 p-4">
            <Card className="w-full max-w-md">
                <CardContent className="pt-6">
                    <div className="text-center space-y-6">
                        {status === "loading" && (
                            <>
                                <div className="flex justify-center">
                                    <Loader2 className="h-16 w-16 animate-spin text-blue-600" />
                                </div>
                                <div className="space-y-2">
                                    <h1 className="text-2xl font-bold">Setting up your account...</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Please wait while we prepare your financial dashboard
                                    </p>
                                </div>
                            </>
                        )}

                        {status === "success" && (
                            <>
                                <div className="flex justify-center">
                                    <div className="rounded-full bg-green-100 dark:bg-green-900 p-4">
                                        <CheckCircle2 className="h-16 w-16 text-green-600 dark:text-green-400" />
                                    </div>
                                </div>
                                <div className="space-y-2">
                                    <h1 className="text-2xl font-bold">Welcome to Paisa+!</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        Your account has been set up successfully
                                    </p>
                                    <p className="text-sm text-gray-500 dark:text-gray-500">
                                        Redirecting to your dashboard...
                                    </p>
                                </div>
                            </>
                        )}

                        {status === "error" && (
                            <>
                                <div className="flex justify-center">
                                    <div className="rounded-full bg-red-100 dark:bg-red-900 p-4">
                                        <AlertCircle className="h-16 w-16 text-red-600 dark:text-red-400" />
                                    </div>
                                </div>
                                <div className="space-y-4">
                                    <h1 className="text-2xl font-bold">Setup Error</h1>
                                    <p className="text-gray-600 dark:text-gray-400">
                                        {error || "Something went wrong during setup"}
                                    </p>
                                    <div className="flex gap-4 justify-center">
                                        <Button
                                            onClick={() => window.location.reload()}
                                            variant="default"
                                        >
                                            Try Again
                                        </Button>
                                        <Button
                                            onClick={() => router.push("/dashboard")}
                                            variant="outline"
                                        >
                                            Go to Dashboard
                                        </Button>
                                    </div>
                                </div>
                            </>
                        )}
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
