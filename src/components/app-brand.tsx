import { Wallet } from "lucide-react";

import { cn } from "@/lib/utils";

type Props = {
  className?: string;
  size?: "sm" | "md" | "lg";
};

const ICON_BOX = {
  sm: "size-7",
  md: "size-8",
  lg: "size-10",
};

const ICON = {
  sm: "size-3.5",
  md: "size-4",
  lg: "size-5",
};

const TEXT = {
  sm: "text-sm",
  md: "text-base",
  lg: "text-lg",
};

export function AppBrand({ className, size = "md" }: Props) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        aria-hidden
        className={cn(
          "flex items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-sm",
          ICON_BOX[size],
        )}
      >
        <Wallet className={ICON[size]} />
      </span>
      <span className={cn("font-semibold tracking-tight", TEXT[size])}>
        Rotinas <span className="text-primary">Financeiras</span>
      </span>
    </span>
  );
}
