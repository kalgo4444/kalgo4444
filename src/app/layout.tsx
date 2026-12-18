import type { Metadata } from 'next';
import './globals.css';

const title = 'Abdulaziz Abdugafurov';
const description = 'Full-Stack Engineer based in Tashkent, Uzbekistan.';

export const metadata: Metadata = {
	title,
	description,
	openGraph: { title, description, siteName: title, type: 'website' },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
	return (
		<html lang='en' className='h-full antialiased'>
			<body className='min-h-full bg-canvas font-sans text-ink flex flex-col'>
				{children}
			</body>
		</html>
	);
}
