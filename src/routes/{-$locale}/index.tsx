import { createFileRoute } from '@tanstack/react-router'
import { Suspense } from 'react'
import { DinoGame } from '@/components/game/DinoGame'
import { translations } from '@/i18n/translations'
import { localePath, resolveLocale } from '@/i18n/utils'
import { seo } from '@/lib/seo'

export const Route = createFileRoute('/{-$locale}/')({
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
		<main id='main-content' className='relative h-dvh overflow-hidden'>
			<Suspense fallback={null}>
				<DinoGame fullscreen locale={'en'} />
			</Suspense>
		</main>
	)
}
