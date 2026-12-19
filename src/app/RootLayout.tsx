import { Outlet, ScrollRestoration } from 'react-router-dom'

import { Header, Footer } from '../components/layout'

export const RootLayout = () => (
  <>
    <Header />
    <main>
      <Outlet />
    </main>
    <Footer />
    <ScrollRestoration />
  </>
)