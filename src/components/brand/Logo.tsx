import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  variant?: "mark" | "full";
  className?: string;
};

export function Logo({ variant = "mark", className = "" }: LogoProps) {
  const isFull = variant === "full";

  return (
    <Link
      href="/"
      aria-label="Sea View Tours & Travel — Home"
      className={`inline-flex items-center rounded-lg bg-white/90 p-2 backdrop-blur-sm ${className}`}
    >
      <Image
        src="/brand/seaview-logo-full.png"
        alt="Sea View Tours & Travel — ...we care..."
        width={240}
        height={240}
        priority
        className={
          isFull
            ? "h-auto w-[180px] object-contain md:w-[220px]"
            : "h-14 w-14 object-contain"
        }
      />
    </Link>
  );
}