import { Outlet } from 'react-router-dom'
import ScrollToTop from '../components/common/ScrollToTop'
import ToastOutlet from '../components/common/ToastOutlet'
import Footer from './Footer'
import Navbar from './Navbar'

function AppLayout() {
  return (
    <div className="relative flex min-h-screen flex-col">
      <ScrollToTop />
      <Navbar />
      <main className="flex-1">
        <div className="mx-auto w-full max-w-[100rem] px-4 pt-10 sm:px-7 lg:px-10">
          <Outlet />
        </div>
      </main>
      <Footer />
      <ToastOutlet />
    </div>
  )
}

export default AppLayout
