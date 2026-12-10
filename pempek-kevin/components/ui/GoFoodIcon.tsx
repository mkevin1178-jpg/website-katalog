import Image from "next/image";

interface GoFoodIconProps {
  size?: number;
  className?: string;
}

export default function GoFoodIcon({ size = 20, className = "" }: GoFoodIconProps) {
  return (
    <Image
      src="/images/assets/Vector-CTA/logo-gofood-baru.webp"
      alt=""
      width={size}
      height={size}
      className={className}
      aria-hidden="true"
    />
  );
}
