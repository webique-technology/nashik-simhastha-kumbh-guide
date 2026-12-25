"use client";

import dynamic from "next/dynamic";

// Three.js is heavy: load it only in the browser, after the page has painted.
const Hero3D = dynamic(() => import("./Hero3D"), {
  ssr: false,
  loading: () => null,
});

export default function Hero3DLoader() {
  return <Hero3D />;
}
