import React from "react";

interface EmptyPageProps {
  imageSrc: string;
  imageAlt?: string;
  title: string;
  description: string;
  children?: React.ReactNode;
  className?: string;
}

export function EmptyPage({
  imageSrc,
  imageAlt,
  title,
  description,
  children,
  className = "",
}: EmptyPageProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-12 rounded-md p-24 text-center ${className} w-full`}
    >
      <img
        src={imageSrc}
        alt={imageAlt}
        className="h-88 w-88 md:h-104 md:w-104 lg:h-124 lg:w-124"
      />
      <div className="flex flex-col gap-2 items-center">
        <h3 className="font-display text-lg md:max-w-xs lg:text-2xl lg:max-w-sm">
          {title}
        </h3>
        <p className="font-body text-xs text-black-secondary max-w-[360px] lg:text-sm">
          {description}
        </p>
        {children}
      </div>
    </div>
  );
}
