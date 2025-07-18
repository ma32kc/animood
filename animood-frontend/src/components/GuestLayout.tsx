import type { ReactNode } from "react";
import { Toaster } from "sonner";

export default function GuestLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center items-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-black px-4">
      {children}
      {/* Toasts */}
      <Toaster position="top-right" />
    </div>
  );
}
