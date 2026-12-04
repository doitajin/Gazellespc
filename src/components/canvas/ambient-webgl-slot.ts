"use client";

export type AmbientWashVariant = "hero" | "cta" | "banner" | "section";

interface SlotCandidate {
  id: string;
  priority: number;
  visible: boolean;
  ratio: number;
  order: number;
  setGranted: (granted: boolean) => void;
}

const VARIANT_PRIORITY: Record<AmbientWashVariant, number> = {
  hero: 100,
  cta: 90,
  banner: 85,
  section: 50,
};

/**
 * Coordinates active ambient WebGL shader washes across sections and subpages so
 * at most ONE lightweight ambient canvas holds a live WebGL context at any instant
 * (preventing browser WebGL context eviction while honoring the subpage 1-canvas cap).
 */
class AmbientWebGLSlotGovernor {
  private candidates = new Map<string, SlotCandidate>();
  private currentHolderId: string | null = null;
  private registrationSeq = 0;

  register(
    id: string,
    variant: AmbientWashVariant,
    setGranted: (granted: boolean) => void,
  ): () => void {
    this.registrationSeq += 1;
    this.candidates.set(id, {
      id,
      priority: VARIANT_PRIORITY[variant],
      visible: false,
      ratio: 0,
      order: this.registrationSeq,
      setGranted,
    });

    return () => {
      const wasHolder = this.currentHolderId === id;
      this.candidates.delete(id);
      if (wasHolder) {
        this.currentHolderId = null;
        this.reconcile();
      }
    };
  }

  updateVisibility(id: string, visible: boolean, ratio: number): void {
    const candidate = this.candidates.get(id);
    if (!candidate) return;
    candidate.visible = visible;
    candidate.ratio = visible ? Math.max(ratio, 0.01) : 0;
    this.reconcile();
  }

  private reconcile(): void {
    let best: SlotCandidate | null = null;
    let bestScore = -Infinity;

    for (const candidate of this.candidates.values()) {
      if (!candidate.visible) continue;
      // Bias slightly toward current holder to prevent rapid ping-ponging near thresholds
      const stickiness = candidate.id === this.currentHolderId ? 15 : 0;
      const score = candidate.priority + candidate.ratio * 25 + stickiness;
      if (score > bestScore) {
        bestScore = score;
        best = candidate;
      }
    }

    const nextHolderId = best ? best.id : null;
    if (nextHolderId === this.currentHolderId) return;

    // Revoke previous holder FIRST so it disposes & frees its WebGL context cleanly
    // before the incoming viewport section allocates a new one.
    if (this.currentHolderId) {
      const prev = this.candidates.get(this.currentHolderId);
      this.currentHolderId = null;
      prev?.setGranted(false);
    }

    if (nextHolderId) {
      const next = this.candidates.get(nextHolderId);
      this.currentHolderId = nextHolderId;
      next?.setGranted(true);
    }
  }
}

export const ambientWebGLGovernor = new AmbientWebGLSlotGovernor();
