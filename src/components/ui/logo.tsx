
import Image from "next/image";

type LogoProps = {
  size?: number;
  className?: string;
};

export default function Logo({ size = 200, className = "" }: LogoProps) {
  return (
    <Image
      src="/branding/logo.svg"
      alt="MR.NET-PRESS logo"
      width={size}
      height={size}
      priority
      className={className}
    />
  );
}
