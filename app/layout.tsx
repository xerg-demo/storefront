import { Analytics } from "@vercel/analytics/react";
import { AnalyticsProvider } from "@/lib/analytics";

export const metadata = { title: "Larkfield Coffee" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AnalyticsProvider>{children}</AnalyticsProvider>
        <Analytics />
      </body>
    </html>
  );
}
