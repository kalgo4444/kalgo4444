import { Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon, TelegramIcon, XIcon } from './brand-icons';
import type { Icon } from './brand-icons';

const links: Array<{
	label: string;
	href: string;
	icon: Icon;
	primary?: boolean;
}> = [
	{
		label: 'LinkedIn',
		href: 'https://www.linkedin.com/in/abdulaziz-abdugafurov/',
		icon: LinkedInIcon,
	},
	{ label: 'X', href: 'https://x.com/kalgo4444', icon: XIcon },
	{ label: 'GitHub', href: 'https://github.com/kalgo4444/', icon: GitHubIcon },
	{
		label: 'Telegram',
		href: 'https://t.me/abdulaziz_abdugafurov',
		icon: TelegramIcon,
	},
	{
		label: 'Email',
		href: 'mailto:abuxyziabd@gmail.com',
		icon: Mail,
		primary: true,
	},
];

export default function Page() {
	return (
		<main className='flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-8 text-center'>
			<div className='flex flex-col gap-3'>
				<h1 className='font-display text-[28px] leading-[1.15] font-medium sm:text-[36px] sm:leading-[1.11]'>
					Abdulaziz Abdugafurov
				</h1>
				<p className='text-base leading-[1.5] text-body'>
					Full-Stack Engineer · Tashkent
				</p>
			</div>
			<ul className='flex w-full max-w-xs flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:flex-wrap sm:justify-center'>
				{links.map(({ label, href, icon: Icon, primary }) => {
					const isExternal = href.startsWith('https://');

					return (
						<li key={label}>
							<a
								href={href}
								target={isExternal ? '_blank' : undefined}
								rel={isExternal ? 'noopener noreferrer' : undefined}
								className={
									primary
										? 'flex h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm leading-none font-medium text-on-primary active:bg-ink-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
										: 'flex h-11 items-center justify-center gap-2 rounded-full border border-hairline-strong bg-canvas px-5 text-sm leading-none font-medium text-ink active:bg-surface-soft focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
								}
							>
								<Icon className='size-4' />
								<span>{label}</span>
							</a>
						</li>
					);
				})}
			</ul>
		</main>
	);
}
