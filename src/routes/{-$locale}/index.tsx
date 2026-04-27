import { createFileRoute } from '@tanstack/react-router'
import { AboutUs } from '@/components/AboutUs'
import { CTASection } from '@/components/CTASection'
import { FollowUs } from '@/components/FollowUs'
import { Footer } from '@/components/Footer'
import { Hero } from '@/components/Hero'
import { SectionDivider } from '@/components/SectionDivider'
import { SectionHeader } from '@/components/SectionHeader'
import { VideoCard } from '@/components/VideoCard'
import { Workshops } from '@/components/Workshops'
import { useTranslation } from '@/i18n/context'
import { translations } from '@/i18n/translations'
import { localePath, resolveLocale } from '@/i18n/utils'
import { SECTION_IDS } from '@/lib/sections'
import { seo } from '@/lib/seo'
import type { YouTubeVideo } from '@/lib/youtube'
import { Suspense } from 'react'
import { DinoGame } from '@/components/game/DinoGame'

async function getVideos(): Promise<YouTubeVideo[]> {
	if (!import.meta.env.SSR) return []

	const { fetchYouTubeVideos } = await import('@/lib/youtube')
	return fetchYouTubeVideos()
}

export const Route = createFileRoute('/{-$locale}/')({
	loader: async () => {
		try {
			const videos = await getVideos()
			return { videos }
		} catch {
			return { videos: [] }
		}
	},
	head: ({ params }) => {
		const locale = resolveLocale(params.locale)
		const t = translations[locale]
		return {
			...seo({
				title: t.seo.homeTitle,
				description: t.seo.homeDescription,
				canonical: localePath('/', locale),
				locale,
			}),
		}
	},
	component: IndexPage,
})

function IndexPage() {
	return (
		<main id='main-content' className='min-h-screen relative'>
			<div
				className='relative flex h-dvh flex-col-reverse overflow-hidden'
				style={{ background: '#A1DCFA' }}
			>
				<div className='relative z-10 mt-auto'>
					<Suspense fallback={null}>
						<DinoGame fullscreen locale={'en'} />
					</Suspense>
				</div>
			</div>
		</main>
	)
}
