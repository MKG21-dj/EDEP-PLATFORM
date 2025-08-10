"use client";

import AuthProvider from "@/context/AuthProvider";
import { I18nProvider } from "@/i18n/provider";

export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <AuthProvider>
      <I18nProvider>{children}</I18nProvider>
    </AuthProvider>
  );
}



