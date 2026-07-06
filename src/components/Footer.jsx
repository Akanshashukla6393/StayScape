import { Building2 } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-950 text-gray-400">
      <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center">
                <Building2 className="w-5 h-5 text-gold-400" />
              </div>
              <span className="text-lg font-semibold text-white tracking-tight">StayScape</span>
            </div>
            <p className="text-gray-500 max-w-sm leading-relaxed text-sm">
              Curated hotels, honest prices, and effortless booking — the way travel was meant to be.
            </p>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Explore</h4>
            <ul className="space-y-2.5 text-sm">
              <li><a href="/" className="hover:text-gold-400 transition-colors">Home</a></li>
              <li><a href="/favorites" className="hover:text-gold-400 transition-colors">Favorites</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white text-sm font-semibold mb-4 uppercase tracking-wider">Contact</h4>
            <ul className="space-y-2.5 text-sm">
              <li>hello@stayscape.com</li>
              <li>+1 (555) 123-4567</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-600">
          <p>&copy; {new Date().getFullYear()} StayScape. All rights reserved.</p>
          <p>Crafted for travelers who expect the best.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;