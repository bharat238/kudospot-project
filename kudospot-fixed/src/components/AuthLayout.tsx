import { ReactNode } from "react";
import { Brand } from "@/components/site/SiteHeader";

export const AuthLayout = ({ children }: { children: ReactNode }) => (
  <main className="flex min-h-[100dvh] items-center justify-center bg-gradient-soft p-4">
    <div className="w-full max-w-md">
      <div className="mb-8 flex justify-center"><Brand /></div>
      <div className="glass rounded-2xl p-6 sm:p-8">{children}</div>
    </div>
  </main>
);
