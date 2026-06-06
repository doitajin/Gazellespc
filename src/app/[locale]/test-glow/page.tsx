"use client";

import { GlowCard } from "@/components/ui/spotlight-card";

export default function GlowCardTestPage() {
    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-8">
            <div className="flex flex-wrap gap-8 justify-center max-w-7xl">
                <GlowCard glowColor="blue">
                    <div className="flex flex-col justify-end h-full">
                        <h3 className="text-white text-2xl font-bold">Blue Glow</h3>
                        <p className="text-gray-300 text-sm mt-2">
                            Hover to see the spotlight effect
                        </p>
                    </div>
                </GlowCard>

                <GlowCard glowColor="purple">
                    <div className="flex flex-col justify-end h-full">
                        <h3 className="text-white text-2xl font-bold">Purple Glow</h3>
                        <p className="text-gray-300 text-sm mt-2">
                            Move your mouse around
                        </p>
                    </div>
                </GlowCard>

                <GlowCard glowColor="green">
                    <div className="flex flex-col justify-end h-full">
                        <h3 className="text-white text-2xl font-bold">Green Glow</h3>
                        <p className="text-gray-300 text-sm mt-2">
                            Beautiful gradient borders
                        </p>
                    </div>
                </GlowCard>

                <GlowCard glowColor="red" size="lg">
                    <div className="flex flex-col justify-end h-full">
                        <h3 className="text-white text-2xl font-bold">Red Glow (Large)</h3>
                        <p className="text-gray-300 text-sm mt-2">
                            Larger size variant
                        </p>
                    </div>
                </GlowCard>

                <GlowCard glowColor="orange" size="sm">
                    <div className="flex flex-col justify-end h-full">
                        <h3 className="text-white text-xl font-bold">Orange (Small)</h3>
                        <p className="text-gray-300 text-xs mt-2">
                            Compact version
                        </p>
                    </div>
                </GlowCard>
            </div>
        </div>
    );
}
