import Image from "next/image";

export default function Logo({
  size = 200,
  className = "",
}: {
  size?: number;
  className?: string;
}) {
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
