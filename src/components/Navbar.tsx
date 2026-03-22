import { useState, useEffect } from 'react';
import { Menu, X, ChevronDown, Instagram } from 'lucide-react';

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Gallery', id: 'gallery' },
  { label: 'Our Team', id: 'team' },
  { 
    label: 'More', 
    id: 'more',
    dropdown: [
      { label: 'FAQs', id: 'faqs' },
      { label: 'Resources', id: 'resources' },
      { label: 'Sample', id: 'sample' }
    ]
  },
  { label: 'Contact', id: 'contact' },
];

export default function Navbar({ activeTab, setActiveTab }: { activeTab: string, setActiveTab: (id: string) => void }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-primary shadow-lg py-2' : 'bg-primary py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-4">
            <img src="https://vbit.ac.in/wp-content/uploads/2023/02/VBIT-LOGO-1.png" alt="VBIT Logo" className="h-12 bg-white p-1 rounded" referrerPolicy="no-referrer" />
            <img src="https://ieeevbitsb.org/assets/img/logo.png" alt="IEEE Logo" className="h-12" referrerPolicy="no-referrer" />
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navItems.map((item) => (
              <div key={item.id} className="relative group">
                {item.dropdown ? (
                  <button 
                    className="flex items-center text-white font-medium hover:text-gray-200 transition-colors"
                    onClick={() => setActiveDropdown(!activeDropdown)}
                  >
                    {item.label} <ChevronDown className="ml-1 h-4 w-4" />
                  </button>
                ) : (
                  <button
                    onClick={() => setActiveTab(item.id)}
                    className={`text-white font-medium hover:text-gray-200 transition-colors ${activeTab === item.id ? 'border-b-2 border-white' : ''}`}
                  >
                    {item.label}
                  </button>
                )}

                {item.dropdown && (
                  <div className="absolute left-0 mt-2 w-48 bg-white rounded-md shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 transform origin-top-left">
                    <div className="py-1">
                      {item.dropdown.map((sub) => (
                        <button
                          key={sub.id}
                          onClick={() => {
                            setActiveTab(sub.id);
                            setActiveDropdown(false);
                          }}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-primary hover:text-white"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-primary border-t border-white/10">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {navItems.map((item) => (
              <div key={item.id}>
                {item.dropdown ? (
                  <>
                    <div className="px-3 py-2 text-white font-medium opacity-50 text-xs uppercase tracking-wider">{item.label}</div>
                    {item.dropdown.map((sub) => (
                      <button
                        key={sub.id}
                        onClick={() => {
                          setActiveTab(sub.id);
                          setIsOpen(false);
                        }}
                        className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/10"
                      >
                        {sub.label}
                      </button>
                    ))}
                  </>
                ) : (
                  <button
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsOpen(false);
                    }}
                    className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-white hover:bg-white/10"
                  >
                    {item.label}
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
