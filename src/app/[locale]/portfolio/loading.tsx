
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

function PortfolioSkeletonCard() {
    return (
        <Card className="overflow-hidden h-full">
            <Skeleton className="w-full aspect-[4/3]" />
            <CardContent className="p-6 space-y-3">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-5/6" />
            </CardContent>
        </Card>
    );
}

export default function Loading() {
     return (
        <div className="bg-background">
            <div className="bg-gradient-to-br from-secondary/30 via-background to-background pt-20 pb-20 relative">
                <div className="container px-4 md:px-6 flex flex-col items-center justify-center relative z-10">
                <div className="flex flex-col items-center justify-center space-y-4 text-center">
                    <div className="space-y-2">
                         <Skeleton className="h-10 w-48 mx-auto" />
                         <Skeleton className="h-5 w-[600px] mx-auto" />
                         <Skeleton className="h-5 w-[500px] mx-auto" />
                    </div>
                     <div className="mt-4 flex justify-center">
                        <Skeleton className="h-10 w-48" />
                    </div>
                </div>
                </div>
            </div>

             <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
                <div className="max-w-7xl mx-auto">
                    <div className="flex justify-center flex-wrap gap-2 mb-12">
                        <Skeleton className="h-10 w-20" />
                        <Skeleton className="h-10 w-28" />
                        <Skeleton className="h-10 w-36" />
                        <Skeleton className="h-10 w-24" />
                        <Skeleton className="h-10 w-32" />
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[...Array(6)].map((_, i) => <PortfolioSkeletonCard key={i} />)}
                    </div>
                </div>
            </div>
        </div>
    )
}
