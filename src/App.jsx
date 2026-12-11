import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { FaCheckCircle } from 'react-icons/fa';
import { StoreProvider } from './context/StoreContext';
import { useStore } from './context/useStore';
import { CartDrawer, LoginModal, QuickViewModal } from './Components/Modals';
import Home from './Pages/Home';
import About from './Pages/About';
import Contact from './Pages/Contact';
import Gallery from './Pages/Gallery';
import Shop from './Pages/Shop';
import Flower from './Pages/Flower';

const GlobalOverlays = () => {
  const { toast } = useStore();

  return (
    <>
      <CartDrawer />
      <LoginModal />
      <QuickViewModal />
      {toast && (
        <div className="toast-banner" role="status">
          <FaCheckCircle size={16} color="#86efac" />
          <span>{toast}</span>
        </div>
      )}
    </>
  );
};

const App = () => {
  return (
    <StoreProvider>
      <Router>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/flower" element={<Flower />} />
        </Routes>
        <GlobalOverlays />
      </Router>
    </StoreProvider>
  );
};

export default App;
