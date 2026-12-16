import { cn } from "../../lib/utils";

export default function NavbarButton({ active, href, onClick, children, className }) {
  return (
    <a
      href={href}
      onClick={
        onClick
          ? (event) => {
              event.preventDefault();
              onClick();
            }
          : undefined
      }
      aria-current={active ? "page" : undefined}
      className={cn(
        "font-sans text-sm font-medium border-b pb-0.5 transition-colors",
        active
          ? "text-text border-text"
          : "text-muted border-transparent hover:text-text-secondary hover:border-text",
        className,
      )}
    >
      {children}
    </a>
  );
}
