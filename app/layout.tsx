import type { Metadata } from "next";
import { Header } from "./header";
import { Background } from "./background";
import "./globals.css";
import styles from "./all.module.css";

export const metadata: Metadata = {
  title: "Charlie's Awesome Website",
  description: "The one. The only.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <div className={styles.page}>
          <Background />
          <div className={styles.container}>
            <Header />
            <main className={styles.main}>{children}</main>
          </div>
        </div>
      </body>
    </html>
  );
}
