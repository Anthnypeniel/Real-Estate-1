import Header from './components/header'
import About from './components/About'
import Projects from './components/projects'
import Testimonials from './components/testimonials'
import Contact from './components/contact'
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Footer from './components/footer';
import AvailableHouse from './components/availableHouses'

function App() {

  return (
    <div className='w-full overflow-hidden' >
    <ToastContainer />
     <Header />
     <About />
     <Projects />
     <AvailableHouse />
     <Testimonials />
     <Contact />
     <Footer />
    </div>
  )
}

export default App
