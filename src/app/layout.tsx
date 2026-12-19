import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";

export const metadata: Metadata = {
  title: "Orderly",
  description: "Orders management dashboard",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <body>
        <div id="dashboard" className="flex min-h-screen">
          <aside className="w-48">sidebar</aside>
          <div id="main-section" className="flex flex-col flex-1">
            <Header />
            <main className="">{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
