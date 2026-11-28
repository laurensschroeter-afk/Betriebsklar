import type { NextConfig } from "next";
import { IMAGE_WIDTHS } from "./lib/image-widths";

const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  poweredByHeader: false,
  images: {
    // Statischer Export: Bilder werden vorab von scripts/build-images.mjs
    // in mehreren Breiten erzeugt und über einen eigenen Loader ausgeliefert.
    loader: "custom",
    loaderFile: "./lib/image-loader.ts",
    deviceSizes: [...IMAGE_WIDTHS],
    imageSizes: [],
  },
};

export default nextConfig;
