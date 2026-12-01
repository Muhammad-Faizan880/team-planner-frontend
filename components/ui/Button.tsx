import type { ButtonHTMLAttributes, ReactNode } from "react";
type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode; variant?: ButtonVariant; icon?: ReactNode };
export function Button({ children, variant = "primary", icon, className = "", ...props }: ButtonProps) { return <button className={`ui-button ui-button-${variant} ${className}`} {...props}>{icon && <span className="ui-button-icon">{icon}</span>}{children}</button>; }
