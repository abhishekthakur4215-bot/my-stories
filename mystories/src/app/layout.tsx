import type { Metadata } from "next";
import 'ux4g-web-components/styles.css';
import "./globals.css";
import { Ux4g } from "@/components/Ux4g";

export const metadata: Metadata = {
  title: "My Stories - MY Bharat",
  description: "Manage stories, podcasts, and reels displayed on MY Bharat platform.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="light">
      <body>
        <Ux4g/>
        {children}
      </body>
    </html>
  );
}
