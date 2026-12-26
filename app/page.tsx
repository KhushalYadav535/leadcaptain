import { SmoothScroll } from "@/components/providers/SmoothScroll";
import { LandingNav } from "@/components/landing/LandingNav";
import { LandingHero } from "@/components/landing/LandingHero";
import { LandingMarquee } from "@/components/landing/LandingMarquee";
import { LandingLivePlayground } from "@/components/landing/LandingLivePlayground";
import { LandingBeforeAfter } from "@/components/landing/LandingBeforeAfter";
import { LandingInteractivePreview } from "@/components/landing/LandingInteractivePreview";
import { LandingManifesto } from "@/components/landing/LandingManifesto";
import { LandingHowItWorks } from "@/components/landing/LandingHowItWorks";
import { LandingModules } from "@/components/landing/LandingModules";
import { LandingFeatureSplits } from "@/components/landing/LandingFeatureSplits";
import { LandingGraphRoadmap } from "@/components/landing/LandingGraphRoadmap";
import { LandingResponseCurve } from "@/components/landing/LandingResponseCurve";
import { LandingRoiCalculator } from "@/components/landing/LandingRoiCalculator";
import { LandingWebhookInspector } from "@/components/landing/LandingWebhookInspector";
import { LandingMetrics } from "@/components/landing/LandingMetrics";
import { LandingUseCases } from "@/components/landing/LandingUseCases";
import { LandingFaq } from "@/components/landing/LandingFaq";
import { LandingFooter } from "@/components/landing/LandingFooter";

export default function LandingPage() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-canvas text-ink">
        <LandingNav />
        <main>
          <LandingHero />
          <LandingMarquee />
          <LandingLivePlayground />
          <LandingBeforeAfter />
          <LandingInteractivePreview />
          <LandingManifesto />
          <LandingHowItWorks />
          <LandingModules />
          <LandingFeatureSplits />
          <LandingGraphRoadmap />
          <LandingResponseCurve />
          <LandingRoiCalculator />
          <LandingWebhookInspector />
          <LandingMetrics />
          <LandingUseCases />
          <LandingFaq />
        </main>
        <LandingFooter />
      </div>
    </SmoothScroll>
  );
}
