
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";

function BlogSkeletonCard() {
    return (
        <Card className="flex flex-col overflow-hidden group h-full">
            <Skeleton className="w-full aspect-video" />
            <CardHeader>
                <Skeleton className="h-6 w-3/4" />
            </CardHeader>
            <CardContent className="flex-grow space-y-2">
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-2/3" />
            </CardContent>
            <CardFooter className="flex justify-between items-center text-sm text-muted-foreground border-t pt-4">
                <Skeleton className="h-5 w-24" />
                <Skeleton className="h-5 w-20" />
            </CardFooter>
        </Card>
    )
}

function CategoriesSkeleton() {
    return (
        <Card>
            <CardHeader>
                <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent className="space-y-3">
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-5/6" />
                <Skeleton className="h-5 w-full" />
                <Skeleton className="h-5 w-4/6" />
                <Skeleton className="h-5 w-5/6" />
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
                         <Skeleton className="h-10 w-80 mx-auto" />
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
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
                    <main className="w-full lg:w-3/4">
                        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
                           {[...Array(6)].map((_, i) => <BlogSkeletonCard key={i} />)}
                        </div>
                    </main>
                     <aside className="w-full lg:w-1/4 space-y-8">
                        <CategoriesSkeleton />
                    </aside>
                </div>
            </div>
        </div>
    )
}
