"use client";

import * as amplitude from "@amplitude/analytics-browser";
import type { AbVariant } from "@/lib/ab-test";

let apiKey = "";
let ready = false;
let abVariant: AbVariant | null = null;

export function initAmplitude(key?: string) {
  if (typeof window === "undefined") return;
  if (key) apiKey = key;
  if (ready || !apiKey) return;
  amplitude.init(apiKey, {
    autocapture: {
      sessions: true,
      pageViews: false,
      formInteractions: false,
      fileDownloads: false,
      elementInteractions: false,
    },
  });
  ready = true;
}

export function setAbVariant(variant: AbVariant) {
  abVariant = variant;
  if (typeof window === "undefined" || !apiKey) return;
  if (!ready) initAmplitude();
  const identify = new amplitude.Identify().set("ab_variant", variant);
  amplitude.identify(identify);
}

export function track(
  event: string,
  props?: Record<string, string | number | boolean>,
) {
  if (typeof window === "undefined" || !apiKey) return;
  if (!ready) initAmplitude();
  amplitude.track(event, {
    ...(abVariant ? { ab_variant: abVariant } : {}),
    ...props,
  });
}

export function identifyInstagram(instagramId: string) {
  if (typeof window === "undefined" || !apiKey) return;
  if (!ready) initAmplitude();
  amplitude.setUserId(`ig:${instagramId}`);
  const identify = new amplitude.Identify()
    .set("instagram_id", instagramId)
    .set("ab_variant", abVariant ?? "unknown");
  amplitude.identify(identify);
}
