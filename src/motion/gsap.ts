/**
 * Single entry point for GSAP. Import gsap and plugins from here so plugins are
 * registered once, and only in the browser (SSR imports stay inert).
 *
 * package.json declares `"sideEffects": false`, so the bundler may drop a bare
 * top-level `registerGsap()` call. Registration is therefore also tied to
 * `useGSAP` (every animation starts there): the wrapper below registers before
 * the first effect runs.
 */
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { CustomEase } from "gsap/CustomEase";
import { useGSAP as useGSAPBase } from "@gsap/react";

let registered = false;

export function registerGsap() {
  if (registered || typeof window === "undefined") return;
  gsap.registerPlugin(ScrollTrigger, SplitText, Flip, CustomEase, useGSAPBase);
  CustomEase.create("cinema", "0.77,0,0.18,1");
  CustomEase.create("settle", "0.16,1,0.3,1");
  gsap.defaults({ ease: "settle", duration: 0.6 });
  ScrollTrigger.config({ ignoreMobileResize: true });
  registered = true;
}

registerGsap();

export const useGSAP: typeof useGSAPBase = ((...args: Parameters<typeof useGSAPBase>) => {
  registerGsap();
  return useGSAPBase(...args);
}) as typeof useGSAPBase;

export { gsap, ScrollTrigger, SplitText, Flip, CustomEase };
