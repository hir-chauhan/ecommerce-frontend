import Navbar from "@/components/navbar";
import Providers from "@/components/providers";
import { SidebarProvider } from "@/components/ui/sidebar";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Poppins } from "next/font/google";
import { Toaster } from "sonner";
import "./globals.css";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
});

export default function RootLayout({ children }: any) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="font-sans antialiased">
        <Providers>
          <TooltipProvider>
            <SidebarProvider defaultOpen={true}>
              <div className="flex flex-col min-h-screen w-full">
                <Navbar />
                <div className="flex-1 flex flex-col">
                  {children}
                </div>
              </div>
            </SidebarProvider>
          </TooltipProvider>
          <Toaster position="top-right" richColors />
        </Providers>
      </body>
    </html>
  );
}