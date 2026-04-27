import {
	createRootRoute,
	HeadContent,
	Outlet,
	Scripts,
} from '@tanstack/react-router'
import { type ReactNode, Suspense } from 'react'
import { DinoGame } from '@/components/game/DinoGame'
import { TooltipProvider } from '@/components/ui/tooltip'
import appCss from '@/index.css?url'

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{ charSet: 'utf-8' },
			{ name: 'viewport', content: 'width=device-width, initial-scale=1.0' },
			{ name: 'theme-color', content: '#ffffff' },
		],
		links: [
			{ rel: 'stylesheet', href: appCss },
			{
				rel: 'apple-touch-icon',
				sizes: '180x180',
				href: '/apple-touch-icon.png',
			},
			{
				rel: 'icon',
				type: 'image/png',
				sizes: '32x32',
				href: '/favicon-32x32.png',
			},
			{
				rel: 'icon',
				type: 'image/png',
				sizes: '16x16',
				href: '/favicon-16x16.png',
			},
			{ rel: 'manifest', href: '/site.webmanifest' },
		],
	}),
	notFoundComponent: NotFound,
	component: RootComponent,
})

function RootComponent() {
	return (
		<RootDocument>
			<Outlet />
		</RootDocument>
	)
}

function RootDocument({ children }: Readonly<{ children: ReactNode }>) {
	return (
		<html lang='it'>
			<head>
				<HeadContent />
				<script async src='https://vibej.am/2026/widget.js' />
			</head>
			<body>
				<TooltipProvider>{children}</TooltipProvider>
				<Scripts />
			</body>
		</html>
	)
}

function NotFound() {
	return (
		<div
			className='relative flex h-dvh flex-col-reverse overflow-hidden'
			style={{ background: '#A1DCFA' }}
		>
			<div className='fixed w-full top-[20%] md:top-20 z-20 flex flex-col items-end md:items-center justify-between px-2 py-4'>
				<h1 className="font-['Press_Start_2P'] text-4xl text-white drop-shadow-md md:text-8xl">
					404
				</h1>
				<a
					href='/'
					className="font-['Press_Start_2P'] text-sm text-white underline drop-shadow-md hover:text-yellow-200 md:text-lg"
				>
					Home
				</a>
			</div>
			<div className='relative z-10 mt-auto'>
				<Suspense fallback={null}>
					<DinoGame fullscreen locale='it' />
				</Suspense>
			</div>
		</div>
	)
}
