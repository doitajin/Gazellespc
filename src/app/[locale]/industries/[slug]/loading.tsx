
import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
    return (
        <>
            <div className="w-full bg-gradient-to-br from-secondary/30 via-background to-background pt-20 pb-20 relative">
                <div className="container px-4 md:px-6 relative z-10">
                    <div className="max-w-7xl mx-auto w-full">
                        <div className="text-center">
                            <Skeleton className="h-6 w-40 mx-auto mb-4" />
                            <Skeleton className="h-12 w-1/2 mx-auto mb-4" />
                            <Skeleton className="h-7 w-3/4 mx-auto" />
                            <div className="mt-4 flex justify-center">
                                <Skeleton className="h-10 w-48" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <div className="w-full">
                <div className="container px-4 md:px-6 py-12 md:py-24 lg:py-32">
                    <div className="max-w-7xl mx-auto space-y-24">
                        {/* Key Benefits Skeleton */}
                        <div>
                            <div className="text-center mb-12">
                                <Skeleton className="h-10 w-1/3 mx-auto mb-4" />
                                <Skeleton className="h-6 w-2/3 mx-auto" />
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="p-6 rounded-lg bg-secondary/30">
                                        <Skeleton className="h-10 w-10 mx-auto mb-4 rounded-full" />
                                        <Skeleton className="h-6 w-3/4 mx-auto mb-2" />
                                        <Skeleton className="h-4 w-full mx-auto" />
                                        <Skeleton className="h-4 w-5/6 mx-auto mt-2" />
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Image and Text Skeleton */}
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div className="space-y-6">
                                <Skeleton className="h-10 w-2/3" />
                                <Skeleton className="h-5 w-full" />
                                <Skeleton className="h-5 w-full" />
                                <Skeleton className="h-5 w-4/5" />
                            </div>
                            <Skeleton className="w-full aspect-[4/3] rounded-lg" />
                        </div>

                         {/* Core Features Skeleton */}
                        <div>
                            <div className="text-center mb-12">
                                <Skeleton className="h-10 w-1/3 mx-auto mb-4" />
                                 <Skeleton className="h-6 w-1/2 mx-auto" />
                            </div>
                             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                {[...Array(6)].map((_, i) => (
                                    <div key={i} className="p-6 rounded-lg border">
                                        <Skeleton className="h-7 w-1/2 mb-4" />
                                        <Skeleton className="h-4 w-full" />
                                        <Skeleton className="h-4 w-5/6 mt-2" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}
