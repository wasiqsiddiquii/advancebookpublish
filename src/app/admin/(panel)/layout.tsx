import type { Metadata } from "next";
import { AdminProvider } from "@/components/admin/AdminContext";
import Shell from "@/components/admin/Shell";

export const metadata: Metadata = { title: "Admin Dashboard", robots: { index: false, follow: false } };

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminProvider>
      <Shell>{children}</Shell>
    </AdminProvider>
  );
}
