import Link from "next/link";

import { AppBrand } from "@/components/app-brand";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-muted/30 px-4 py-12">
      <Link href="/" aria-label="Página inicial" className="mb-8">
        <AppBrand size="md" />
      </Link>
      {children}
    </div>
  );
}
