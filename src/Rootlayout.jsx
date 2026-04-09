import { Outlet } from 'react-router-dom';
import Topbar from './components/Topbar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ScrollToTop from './ScrollToTop';


export default function RootLayout() {
  return (
    <div>
      <ScrollToTop />
      <Topbar />
      <Navbar />
      <Outlet />
      <Footer />
    </div>
  );
};