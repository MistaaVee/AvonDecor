import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-primary/10 bg-background py-12">
      <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div>
          <h3 className="text-lg font-bold tracking-tight mb-4 text-primary">AVON DECOR</h3>
          <p className="text-sm text-foreground/70 max-w-xs">
            A multi-vertical manufacturing and design company, providing industrial precision and beautiful interiors.
          </p>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-primary">Solutions</h4>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li><Link href="/interiors" className="hover:text-accent transition-colors">Interiors & Furniture</Link></li>
            <li><Link href="/laser-fabrication" className="hover:text-accent transition-colors">Laser & Fabrication</Link></li>
            <li><Link href="/3d-printing" className="hover:text-accent transition-colors">3D Printing</Link></li>
            <li><Link href="/custom-projects" className="hover:text-accent transition-colors">Custom Projects</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-primary">Company</h4>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li><Link href="/about" className="hover:text-accent transition-colors">About Us</Link></li>
            <li><Link href="/contact" className="hover:text-accent transition-colors">Contact</Link></li>
            <li><Link href="/careers" className="hover:text-accent transition-colors">Careers</Link></li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4 text-primary">Legal</h4>
          <ul className="space-y-2 text-sm text-foreground/80">
            <li><Link href="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
            <li><Link href="/terms" className="hover:text-accent transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>
      <div className="container mx-auto px-4 mt-12 pt-8 border-t border-primary/10 text-sm text-foreground/60 text-center">
        © {new Date().getFullYear()} Avon Decor. All rights reserved.
      </div>
    </footer>
  );
}
