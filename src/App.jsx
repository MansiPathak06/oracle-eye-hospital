
import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import RootLayout from './Rootlayout';
import Home from './pages/Home';

// PAGES
import About from './pages/About';
import Contact from './pages/Contact';
import News from './pages/News';
import Gallery from './pages/Gallery';
import Academic from './pages/Academic';
import Empanelment from './pages/Empanelment';
import Specialist from './pages/Specialist';
import Charitable from './pages/Charitable';
import Testimonials from './pages/Testimonials';
import Articles from './pages/Articles'

// SubPages
import Vitreoretinacinic from './pages/Vitreoretinacinic';
import Cataractservice from './pages/Cataractservice';
import Glaucomaservice from './pages/Glaucomaservice';
import Pediatriceyeservice from './pages/Pediatriceyeservice';
import Computervisionsyndrome from './pages/Computervisionsyndrome';
import Cornearefractive from './pages/Cornearefractive';
import Blogs from './pages/Blogs';
import Chairmanmessage from './pages/Chairmanmessage';
import BoardofDirectors from './pages/BoardofDirectors';


//Appointment and Feedback
import Feedback from './pages/Feedback'
import Appointment from './pages/Appointment';
import Thankyou from './pages/Thankyou';




const router = createBrowserRouter([
  {
    path: '/',
    element: <RootLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'Home', element: <Home /> },
      { path: 'About', element: <About /> },
      { path: 'Contact', element: <Contact /> },
      { path: 'News', element: <News /> },
      { path: 'Gallery', element: <Gallery /> },
      { path: 'Academic', element: <Academic /> },
      { path: 'Empanelment', element: <Empanelment /> },
      { path: 'Charitable', element: <Charitable /> },
      { path: 'Specialist', element: <Specialist /> },
      { path: 'Cataractservice', element: <Cataractservice /> },
      { path: 'Glaucomaservice', element: <Glaucomaservice /> },
      { path: 'Vitreoretinacinic', element: <Vitreoretinacinic /> },
      { path: 'Pediatriceyeservice', element: <Pediatriceyeservice /> },
      { path: 'Computervisionsyndrome', element: <Computervisionsyndrome /> },
      { path: 'Cornearefractive', element: <Cornearefractive /> },
      { path: 'Testimonials', element: <Testimonials /> },
      { path: 'Appointment', element: <Appointment /> },
      { path: 'Blogs', element: <Blogs /> },
      { path: 'Feedback', element: <Feedback /> },
      { path: 'Articles', element: <Articles /> },
      { path: 'Chairmanmessage', element: <Chairmanmessage /> },
      { path: 'BoardofDirectors', element: <BoardofDirectors /> },
      { path: 'Thankyou', element: <Thankyou /> }
    ],
  },
]);

export default function App() {
  return <RouterProvider router={router} />;
}