import type { ReactNode } from "react";

type DesktopShortcutProps = {
  label: string;
  href: string;
  icon: ReactNode;
  external?: boolean;
};

export function DesktopShortcut({
  label,
  href,
  icon,
  external = false,
}: DesktopShortcutProps) {
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noreferrer" : undefined}
      className="desktop-shortcut group"
    >
      <div className="desktop-shortcut-icon">{icon}</div>
      <span>{label}</span>
    </a>
  );
}
