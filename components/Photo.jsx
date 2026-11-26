import { photoStyle } from "@/lib/config";

export default function Photo({ i = 0, className = "", style }) {
  return (
    <div
      aria-hidden
      className={`bg-cover bg-center ${className}`}
      style={{ ...photoStyle(i), ...style }}
    />
  );
}