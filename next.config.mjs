import { withSentryConfig } from "@sentry/nextjs";

/** @type {import('next').NextConfig} */
const nextConfig = {
  images: { remotePatterns: [{ hostname: "images.larkfield.test" }] },
};

export default withSentryConfig(nextConfig, {
  org: "larkfield",
  project: "storefront",
  silent: true,
});
