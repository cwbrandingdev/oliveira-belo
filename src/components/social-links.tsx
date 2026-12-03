import { social } from "@/config/site";
import { cn } from "@/lib/utils";

const icons: Record<string, React.ReactNode> = {
  Facebook: (
    <path
      fill="currentColor"
      d="M13.6 21v-8h2.7l.4-3.1h-3.1V7.900c0-.9.3-1.5 1.6-1.500h1.700V3.600c-.3 0-1.300-.1-2.4-.1-2.4 0-4 1.5-4 4.100v2.300H7.800V13h2.700v8z"
    />
  ),
  Instagram: (
    <g fill="none" stroke="currentColor" strokeWidth="1.7">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" />
    </g>
  ),
};

export function SocialLinks({ className }: { className?: string }) {
  return (
    <ul className={cn("gap-3", className)}>
      {social.map((item) => (
        <li key={item.href}>
          <a
            href={item.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={item.label}
            className="flex size-10 items-center justify-center rounded-full border border-gold text-peach transition-colors hover:bg-gold hover:text-navy-deep"
          >
            <svg viewBox="0 0 24 24" aria-hidden className="size-4.5">
              {icons[item.label]}
            </svg>
          </a>
        </li>
      ))}
    </ul>
  );
}
