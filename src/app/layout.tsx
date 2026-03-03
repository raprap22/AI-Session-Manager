import "./globals.css";
import { ThemeProvider } from "next-themes";

export const metadata = {
  title: "AI Session Manager",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider
          attribute="class"
        >
          <div className="bg-white text-black dark:bg-black dark:text-white min-h-screen transition-colors duration-300">
            {children}
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}