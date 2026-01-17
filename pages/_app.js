import DefaultLayout from '@/components/layout/Default'
import '@/styles/globals.css'

export default function App({ Component, pageProps }) {
    return (
        <DefaultLayout>
            <Component {...pageProps} />
        </DefaultLayout>
    )
}
