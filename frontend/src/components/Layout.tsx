import { Outlet } from '@tanstack/react-router';
import { Leaf } from 'lucide-react';
import { Link } from '@tanstack/react-router';

export default function Layout() {
  const currentYear = new Date().getFullYear();
  const appIdentifier = encodeURIComponent(
    typeof window !== 'undefined' ? window.location.hostname : 'cropdoc-app'
  );

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link to="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
              <div className="bg-primary p-2 rounded-lg">
                <Leaf className="w-6 h-6 text-primary-foreground" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-foreground">CropDoc</h1>
                <p className="text-xs text-muted-foreground">AI Crop Disease Identifier</p>
              </div>
            </Link>
            <nav>
              <Link to="/analyze">
                <button className="px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors">
                  Analyze Crop
                </button>
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Banner */}
      <div className="w-full h-32 md:h-48 overflow-hidden bg-gradient-to-r from-primary/20 to-accent/20">
        <img
          src="/assets/generated/hero-crops.dim_1200x400.png"
          alt="Healthy crops in field"
          className="w-full h-full object-cover opacity-80"
        />
      </div>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card/30 mt-auto">
        <div className="container mx-auto px-4 py-6">
          <div className="text-center text-sm text-muted-foreground">
            <p className="mb-2">
              © {currentYear} CropDoc. All rights reserved.
            </p>
            <p className="flex items-center justify-center gap-1">
              Built with <span className="text-destructive">❤</span> using{' '}
              <a
                href={`https://caffeine.ai/?utm_source=Caffeine-footer&utm_medium=referral&utm_content=${appIdentifier}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-medium"
              >
                caffeine.ai
              </a>
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
