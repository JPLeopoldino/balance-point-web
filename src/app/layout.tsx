import type { Metadata } from "next";
import { cookies } from "next/headers";
import { Suspense } from "react";
import { Nunito, Inter } from "next/font/google";
import { Providers } from "@/components/providers";
import "./globals.css";

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Balance Point",
  description: "Track your income, manage bills, and monitor your finances",
};

const THEME_COOKIE = "theme";

async function ThemeWrapper({ children }: { children: React.ReactNode }) {
  const cookieStore = await cookies();
  const themeCookie = cookieStore.get(THEME_COOKIE)?.value;
  const initialTheme =
    themeCookie === "dark" || themeCookie === "light" || themeCookie === "system"
      ? themeCookie
      : "system";
  return <Providers initialTheme={initialTheme}>{children}</Providers>;
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/* Cookie-only: resolve theme (default "system") and set dark class before paint to avoid flash */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){var c=document.cookie.match(/theme=([^;]+)/);var t=(c&&c[1])?c[1].trim():'system';if(t!=='light'&&t!=='dark')t='system';var r=t==='dark'||(t==='system'&&typeof matchMedia!=='undefined'&&matchMedia('(prefers-color-scheme: dark)').matches);document.documentElement.classList.toggle('dark',!!r);})();`,
          }}
        />
      </head>
      <body
        className={`${nunito.variable} ${inter.variable} antialiased`}
      >
        <Suspense fallback={<Providers>{children}</Providers>}>
          <ThemeWrapper>{children}</ThemeWrapper>
        </Suspense>
      </body>
    </html>
  );
}
