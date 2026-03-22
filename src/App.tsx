import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import About from './pages/About';
import Gallery from './pages/Gallery';
import Contact from './pages/Contact';
import FAQs from './pages/FAQs';
import Resources from './pages/Resources';
import Sample from './pages/Sample';
import Team from './pages/Team';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');

  // Scroll to top when tab changes
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [activeTab]);

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Home />;
      case 'about': return <About />;
      case 'gallery': return <Gallery />;
      case 'contact': return <Contact />;
      case 'faqs': return <FAQs />;
      case 'resources': return <Resources />;
      case 'sample': return <Sample />;
      case 'team': return <Team />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-grow pt-20">
        {renderContent()}
      </main>

      <Footer />
    </div>
  );
}
