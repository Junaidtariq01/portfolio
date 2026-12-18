import Image from "next/image";

const Logo = () => {
  return (
    <div className="relative h-11 w-11 shrink-0 rounded-full p-0.5 ring-1 ring-[var(--border-glass)] bg-white/5">
      <Image
        priority
        width={48}
        height={48}
        src="/logo2.png"
        alt="Junaid Tariq - logo"
        className="h-full w-full object-contain animate-spin-slow"
      />
    </div>
  );
};

export default Logo;
