import { ThemeProvider } from "next-themes";
import { Navbar } from "./navbar";

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <Navbar />
      <main className="px-[20px]">{children}</main>
    </ThemeProvider>
  );
}
