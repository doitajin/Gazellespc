
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardHeader, CardContent } from "@/components/ui/card";

function SidebarSkeleton() {
    return (
        <aside className="w-full lg:w-1/3 space-y-8 sticky top-24 self-start">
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
             <Card>
                <CardHeader>
                    <Skeleton className="h-6 w-24" />
                </CardHeader>
                <CardContent className="space-y-3">
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-5/6" />
                    <Skeleton className="h-5 w-full" />
                    <Skeleton className="h-5 w-4/6" />
                </CardContent>
            </Card>
        </aside>
    );
}

function RelatedPostsSkeleton() {
    return (
        <section className="mt-16">
            <Skeleton className="h-10 w-1/3 mx-auto mb-8" />
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[...Array(3)].map((_, i) => (
                    <Card key={i}>
                        <Skeleton className="w-full aspect-video" />
                        <CardHeader><Skeleton className="h-6 w-3/4" /></CardHeader>
                        <CardContent className="space-y-2">
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                        </CardContent>
                    </Card>
                ))}
            </div>
        </section>
    );
}


export default function Loading() {
    return (
        <article>
            <div className="bg-gradient-to-br from-secondary/30 via-background to-background pt-24 pb-32 relative">
                <div className="container px-4 md:px-6 relative z-10">
                    <header className="mb-8 text-center max-w-4xl mx-auto">
                        <Skeleton className="h-5 w-24 mx-auto mb-4" />
                        <Skeleton className="h-12 w-full max-w-2xl mx-auto mb-6" />
                        <div className="flex items-center justify-center gap-6">
                           <Skeleton className="h-5 w-32" />
                           <Skeleton className="h-5 w-40" />
                        </div>
                    </header>
                    <div className="mt-8 flex justify-center">
                        <Skeleton className="h-10 w-48" />
                    </div>
                </div>
            </div>

             <div className="container px-4 md:px-6 -mt-24 relative z-10">
                <div className="max-w-5xl mx-auto">
                    <Skeleton className="w-full aspect-video rounded-lg shadow-2xl border-4 border-background" />
                </div>
            </div>

            <div className="container px-4 md:px-6 py-12 md:py-16">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col lg:flex-row gap-12 lg:gap-16">
                        <main className="w-full lg:w-2/3">
                            <Card>
                                <CardHeader>
                                    <Skeleton className="h-10 w-36" />
                                </CardHeader>
                                <CardContent className="border-t pt-8 space-y-4">
                                    <Skeleton className="h-6 w-3/4" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-5/6" />
                                    <br/>
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-2/3" />
                                    <br/>
                                    <Skeleton className="h-6 w-1/2" />
                                    <Skeleton className="h-4 w-full" />
                                    <Skeleton className="h-4 w-full" />
                                </CardContent>
                            </Card>
                        </main>
                        <SidebarSkeleton />
                    </div>
                    <RelatedPostsSkeleton />
                </div>
            </div>
        </article>
    )
}
