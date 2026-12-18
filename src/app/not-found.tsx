import Link from 'next/link';

export default function NotFound() {
	return (
		<main className='flex min-h-dvh flex-col items-center justify-center gap-6 px-6 py-8 text-center'>
			<div className='flex flex-col gap-3'>
				<h1 className='font-display text-[28px] leading-[1.15] font-medium sm:text-[36px] sm:leading-[1.11]'>
					404
				</h1>
				<p className='text-base leading-[1.5] text-body'>
					This page could not be found.
				</p>
			</div>
			<Link
				href='/'
				className='flex h-9 items-center justify-center rounded-full bg-primary px-5 text-sm leading-none font-medium text-on-primary active:bg-ink-deep focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring'
			>
				Home
			</Link>
		</main>
	);
}
