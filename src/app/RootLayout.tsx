import { Outlet } from 'react-router-dom'

import { Header, Footer } from '../components/layout'

export const RootLayout = () => (
  <>
    <Header />
    <main>
      <Outlet />
    </main>
    <Footer />
  </>
)