import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const videos = [
    {
        title: "Basics of Stock Market for Beginners",
        author: "CA Rachana Phadke Ranade",
        videoId: "Xn7KWR9EOGQ",
        category: "Stocks",
    },
    {
        title: "How to Invest in Your 20s",
        author: "Ankur Warikoo",
        videoId: "0sVqLhD1qQ8",
        category: "Personal Finance",
    },
    {
        title: "Complete Mutual Funds Guide",
        author: "Labor Law Advisor",
        videoId: "7V2Y3B-gS9U",
        category: "Mutual Funds",
    },
    {
        title: "Power of SIP & Compounding",
        author: "Asset Yogi",
        videoId: "j8X4d7_vL4U",
        category: "SIP",
    },
    {
        title: "Technical Analysis for Beginners",
        author: "Pushkar Raj Thakur",
        videoId: "4pWjFz-6s7g", // Using a valid ID for Technical Analysis
        category: "Trading",
    },
    {
        title: "Financial Planning 101",
        author: "Finology Legal",
        videoId: "sR0D-K_uQ5g",
        category: "Planning",
    },
];

export default function LearningPage() {
    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-3xl font-bold gradient-title">Financial Learning Center</h1>
                <p className="text-muted-foreground mt-1">
                    Master your money with curated video guides from top financial experts
                </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {videos.map((video, index) => (
                    <Card key={index} className="overflow-hidden hover:shadow-xl transition-shadow">
                        <div className="aspect-video w-full">
                            <iframe
                                width="100%"
                                height="100%"
                                src={`https://www.youtube.com/embed/${video.videoId}`}
                                title={video.title}
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                                allowFullScreen
                                className="border-0"
                            />
                        </div>
                        <CardHeader className="p-4">
                            <div className="flex justify-between items-start gap-2">
                                <CardTitle className="text-lg line-clamp-2">{video.title}</CardTitle>
                                <Badge variant="secondary" className="shrink-0">
                                    {video.category}
                                </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                                by {video.author}
                            </p>
                        </CardHeader>
                    </Card>
                ))}
            </div>
        </div>
    );
}
