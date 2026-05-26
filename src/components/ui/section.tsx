import type { ReactNode } from "react";
import { clsx } from "clsx";

interface SectionProps {
  title: string;
  children: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function Section({ title, children, action, className }: SectionProps) {
  return (
    <section
      className={clsx(
        "rounded-xl border border-border bg-surface p-6 shadow-sm",
        className,
      )}
    >
      <div className="mb-6 flex items-center justify-between border-b border-border pb-4">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">
          {title}
        </h2>
        {action && <div>{action}</div>}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  );
}
