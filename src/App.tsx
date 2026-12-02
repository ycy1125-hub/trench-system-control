import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { QuoteCartProvider } from './context/QuoteCartContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { QuoteDrawer } from './components/QuoteDrawer';
import { MobileActionBar } from './components/MobileActionBar';
import { ScrollToTop } from './components/ScrollToTop';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { ConfiguratorPage } from './pages/ConfiguratorPage';
import { ServicesPage } from './pages/ServicesPage';
import { AboutPage } from './pages/AboutPage';
import { SafetyResourcesPage } from './pages/SafetyResourcesPage';
import { ClassroomPage } from './pages/ClassroomPage';
import { FaqPage } from './pages/FaqPage';
import { ContactPage } from './pages/ContactPage';

export function App() {
  return (
    <QuoteCartProvider>
      <BrowserRouter basename={import.meta.env.BASE_URL}>
        <ScrollToTop />
        <div className="min-h-screen flex flex-col bg-white text-[#121A45]">
          <Navbar />
          <QuoteDrawer />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/products" element={<ProductsPage />} />
              <Route path="/products/:slug" element={<ProductDetailPage />} />
              <Route path="/configurator" element={<ConfiguratorPage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/safety-resources" element={<SafetyResourcesPage />} />
              <Route path="/classroom" element={<ClassroomPage />} />
              <Route path="/faqs" element={<FaqPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<HomePage />} />
            </Routes>
          </main>
          <Footer />
          <MobileActionBar />
        </div>
      </BrowserRouter>
    </QuoteCartProvider>
  );
}

export default App;
