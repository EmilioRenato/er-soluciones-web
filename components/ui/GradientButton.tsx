import Link from "next/link";

type GradientButtonProps = {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  target?: string;
};

export function GradientButton({
  href,
  children,
  variant = "primary",
  target,
}: GradientButtonProps) {
  const className =
    variant === "primary"
      ? "inline-flex items-center justify-center rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-violet-600 px-6 py-4 text-sm font-bold text-white shadow-2xl shadow-blue-950/40 transition duration-300 hover:-translate-y-0.5 hover:shadow-cyan-500/20"
      : "inline-flex items-center justify-center rounded-2xl border border-slate-700/80 bg-white/5 px-6 py-4 text-sm font-bold text-slate-100 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:border-cyan-300/50 hover:bg-cyan-300/10";

  return (
    <Link href={href} target={target} className={className}>
      {children}
    </Link>
  );
}
