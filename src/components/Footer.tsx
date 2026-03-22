import { Instagram } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-black text-white py-8">
      <div className="max-w-7xl mx-auto px-4 text-center">
        <p className="text-sm mb-4">Designed and Developed by Web Designing Team | Avishkar 2K26</p>
        <a 
          href="https://instagram.com/avishkar.2k26" 
          target="_blank" 
          rel="noopener noreferrer"
          className="inline-flex items-center space-x-2 hover:text-primary transition-colors"
        >
          <Instagram className="h-5 w-5" />
          <span>Avishkar.2K26</span>
        </a>
      </div>
    </footer>
  );
}
