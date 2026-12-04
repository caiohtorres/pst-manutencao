"use client";

import type { CSSProperties, PointerEvent, ReactNode } from "react";

type MagneticLinkProps = {
  href: string;
  children: ReactNode;
  className?: string;
  target?: string;
  rel?: string;
};

export default function MagneticLink({
  href,
  children,
  className,
  target,
  rel,
}: MagneticLinkProps) {
  function move(event: PointerEvent<HTMLAnchorElement>) {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left - bounds.width / 2) * 0.07;
    const y = (event.clientY - bounds.top - bounds.height / 2) * 0.07;
    event.currentTarget.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function reset(event: PointerEvent<HTMLAnchorElement>) {
    event.currentTarget.style.transform = "translate3d(0, 0, 0)";
  }

  return (
    <a
      href={href}
      target={target}
      rel={rel}
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ transition: "transform 180ms ease" } as CSSProperties}
      className={className}
    >
      {children}
    </a>
  );
}
