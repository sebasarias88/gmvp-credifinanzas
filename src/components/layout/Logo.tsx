import { cn } from "@/lib/cn";

/** Official logo. A plain SVG file: no image optimization needed. */
export function Logo({ className }: { className?: string }) {
  // eslint-disable-next-line @next/next/no-img-element
  return <img src="/logo.svg" alt="GMVP Credifinanzas S.A.S" width={109} height={62} className={cn("h-[52px] w-auto md:h-[62px]", className)} />;
}
