import { Mail } from "lucide-react"
import { GitHubIcon, LinkedInIcon, TelegramIcon, XIcon, type Icon } from "./brand-icons"

const links: { label: string; href: string; icon: Icon }[] = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/abdulaziz-abdugafurov/",
    icon: LinkedInIcon,
  },
  { label: "X", href: "https://x.com/kalgo4444", icon: XIcon },
  { label: "GitHub", href: "https://github.com/kalgo4444/", icon: GitHubIcon },
  { label: "Telegram", href: "https://t.me/abdulaziz_abdugafurov", icon: TelegramIcon },
  { label: "Email", href: "mailto:abuxyziabd@gmail.com", icon: Mail },
];

export default function Page() {
  return (
    <main className="flex min-h-dvh flex-col items-center justify-center gap-8 px-6 py-8 text-center">
      <div className="flex flex-col gap-3">
        <h1 className="text-4xl font-medium tracking-tight sm:text-5xl">
          Abdulaziz Abdugafurov
        </h1>
        <p>Full-Stack Engineer · Tashkent</p>
      </div>
      <ul className="flex w-full max-w-xs flex-col gap-4 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center">
        {links.map(({ label, href, icon: Icon }) => {
          const isExternal = href.startsWith("https://")

          return (
            <li key={label}>
              <a
                href={href}
                target={isExternal ? "_blank" : undefined}
                rel={isExternal ? "noopener noreferrer" : undefined}
                className="flex items-center justify-center gap-2 rounded-full border border-current/40 px-5 py-3 transition hover:border-current/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-current active:bg-current/10 motion-safe:hover:scale-105 motion-safe:active:scale-95"
              >
                <Icon className="size-5" />
                <span>{label}</span>
              </a>
            </li>
          )
        })}
      </ul>
    </main>
  );
}
