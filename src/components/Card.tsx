import type { ReactNode } from "react";

function Card({
  title,
  subtitle,
  desc,
  children,
}: {
  title: string;
  subtitle: string;
  desc: string;
  children: ReactNode;
}) {
  return (
    <div className="w-full h-full rounded-2xl bg-(--coolor-primary) flex flex-col gap-6 p-5 justify-center align-middle items-center relative">
      <div className="flex flex-col gap-2">
        <h2 className="text-(--coolor-white) text-4xl text-center leading-relaxed">
          {title}
        </h2>
        <p className="text-(--coolor-white) text-xl text-center">{subtitle}</p>
        <p className="text-(--coolor-white) text-center">{desc}</p>
      </div>
      {children}
    </div>
  );
}

export default Card;
