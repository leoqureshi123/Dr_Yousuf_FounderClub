import { Mail, Linkedin, Twitter, Facebook, Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function Footer() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      window.scrollTo({ top: offsetPosition, behavior: 'smooth' });
    }
  };

  return (
    <footer className="relative bg-gradient-to-b from-card/50 to-background border-t border-primary/20 py-12 overflow-hidden">
      <div className="absolute inset-0 liquid-ether opacity-10" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-lg font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
              Founders Club
            </h3>
            <p className="text-sm text-foreground/70">
              Empowering digital reach through innovative e-commerce solutions.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Quick Links</h4>
            <div className="space-y-2">
              {['About', 'Features', 'Stores'].map((link) => (
                <button
                  key={link}
                  onClick={() => scrollToSection(link.toLowerCase())}
                  className="block text-sm text-foreground/70 hover:text-primary transition-colors"
                  data-testid={`link-footer-${link.toLowerCase()}`}
                >
                  {link}
                </button>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Categories</h4>
            <div className="space-y-2">
              {['Fashion', 'Watches', 'Bridal', 'Electronics'].map((category) => (
                <div key={category} className="text-sm text-foreground/70">
                  {category}
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-foreground mb-4">Want to Join?</h4>
            <a
              href="https://forms.gle/your-form-link"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white rounded-lg transition-all hover:shadow-lg hover:shadow-primary/50"
              data-testid="link-join-us"
            >
              <LinkIcon className="w-4 h-4" />
              Connect With Us
            </a>
            <div className="flex gap-2 mt-4">
              <Button variant="ghost" size="icon" className="hover:text-primary" data-testid="button-social-mail">
                <Mail className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary" data-testid="button-social-linkedin">
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary" data-testid="button-social-twitter">
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="hover:text-primary" data-testid="button-social-facebook">
                <Facebook className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-primary/20 text-center">
          <p className="text-sm text-foreground/60">
            © {new Date().getFullYear()} Founders Club by Dr. Yousuf. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
