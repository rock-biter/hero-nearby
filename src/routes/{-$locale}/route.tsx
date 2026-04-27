import { createFileRoute, notFound, Outlet } from '@tanstack/react-router'
import { I18nProvider } from '@/i18n/context'
import { isValidLocale, resolveLocale } from '@/i18n/utils'

export const Route = createFileRoute('/{-$locale}')({
	beforeLoad: ({ params }) => {
		if (!isValidLocale(params.locale)) {
			throw notFound()
		}
	},
	component: LocaleLayout,
})

function LocaleLayout() {
	const { locale: localeParam } = Route.useParams()
	const locale = resolveLocale(localeParam)

	return (
		<I18nProvider locale={locale}>
			<Outlet />
		</I18nProvider>
	)
}
