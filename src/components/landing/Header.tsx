import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { Menu, Phone } from "lucide-react";

const navItems = [
  { label: "Trang chủ", href: "#hero" },
  { label: "Đơn hàng", href: "#orders" },
  { label: "Quy trình", href: "#process" },
  { label: "Liên hệ", href: "#contact" },
];

const Header = () => {
  const [open, setOpen] = useState(false);

  const scrollTo = (href: string) => {
    setOpen(false);
    const el = document.querySelector(href);
    el?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-50 border-b border-border/30 bg-secondary text-secondary-foreground">
      <div className="container flex h-14 items-center justify-between px-4">
        <a href="#hero" className="flex items-center gap-1 text-lg font-bold tracking-tight">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">JP</span>
          <span className="text-primary">JAPAN</span>
          <span className="text-secondary-foreground">-PRO</span>
        </a>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-5 md:flex">
          {navItems.map((item) => (
            <button
              key={item.href}
              onClick={() => scrollTo(item.href)}
              className="text-xs font-medium text-secondary-foreground/70 transition-colors hover:text-primary"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="hidden h-8 gap-1 border-primary/30 px-3 text-xs text-primary sm:inline-flex">
            <Phone className="h-3 w-3" />
            Hotline
          </Button>

          {/* Mobile menu */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="h-8 w-8 md:hidden">
                <Menu className="h-5 w-5" />
              </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 bg-secondary text-secondary-foreground">
              <SheetTitle className="text-secondary-foreground">Menu</SheetTitle>
              <nav className="mt-6 flex flex-col gap-3">
                {navItems.map((item) => (
                  <button
                    key={item.href}
                    onClick={() => scrollTo(item.href)}
                    className="text-left text-sm font-medium transition-colors hover:text-primary"
                  >
                    {item.label}
                  </button>
                ))}
                <Button size="sm" className="mt-3 w-full gap-1 text-xs">
                  <Phone className="h-3 w-3" />
                  1900-xxxx
                </Button>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
};

export default Header;
