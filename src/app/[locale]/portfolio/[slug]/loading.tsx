
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

function SidebarSkeleton() {
    return (
        <aside className="w-full lg:w-1/4 space-y-8 sticky top-24 self-start">
            <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-32" />
                </CardHeader>
                <CardContent className="space-y-4">
                    {[...Array(3)].map((_, i) => (
                         <div key={i} className="flex items-start gap-4">
                            <Skeleton className="w-20 h-20 flex-shrink-0 rounded-md" />
                            <div className="space-y-2 flex-grow">
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-3/4" />
                                <Skeleton className="h-4 w-1/2 mt-2" />
                            </div>
                        </div>
                    ))}
                </CardContent>
            </Card>
        </aside>
    );
}


export default function Loading() {
    return (
        <article>
            <div className="bg-gradient-to-br from-secondary/30 via-background to-background pt-24 pb-32 relative">
                <div className="container px-4 md:px-6 relative z-10">
                    <header className="mb-8 text-center max-w-4xl mx-auto">
                        <Skeleton className="h-12 w-full max-w-2xl mx-auto mb-6" />
                        <div className="flex items-center justify-center gap-6">
                           <Skeleton className="h-5 w-40" />
                           <Skeleton className="h-5 w-32" />
                        </div>
                    </header>
                    <div className="mt-8 flex justify-center">
                        <Skeleton className="h-10 w-48" />
                    </div>
                </div>
            </div>

             <div className="container px-4 md:px-6 -mt-24 relative z-10">
                <div className="max-w-7xl mx-auto">
                    <Skeleton className="w-full aspect-video rounded-lg shadow-lg border-4 border-background" />
                </div>
            </div>

            <div className="container px-4 md:px-6 py-12 md:py-16">
                <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-12">
                    <main className="w-full lg:w-3/4">
                        <Card>
                            <CardHeader>
                                <Skeleton className="h-10 w-40" />
                            </CardHeader>
                            <CardContent className="space-y-4 pt-8 border-t">
                                <Skeleton className="h-6 w-3/4" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-5/6" />
                                <br/>
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-full" />
                                <Skeleton className="h-4 w-2/3" />
                            </CardContent>
                        </Card>
                    </main>
                    <SidebarSkeleton />
                </div>
            </div>
        </article>
    )
}
