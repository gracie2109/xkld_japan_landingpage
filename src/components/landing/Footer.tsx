import { Phone, Mail, MapPin } from "lucide-react";
import { Home, Briefcase, GitBranch, MessageCircle } from "lucide-react";

const navItems = [
  { icon: Home, label: "Trang chủ", href: "#hero" },
  { icon: Briefcase, label: "Đơn hàng", href: "#orders" },
  { icon: GitBranch, label: "Quy trình", href: "#process" },
  { icon: MessageCircle, label: "Liên hệ", href: "#contact" },
];

const Footer = () => {
  const scrollTo = (href: string) => {
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <footer className="border-t border-border bg-secondary px-4 py-8 text-secondary-foreground">
        <div className="container grid gap-6 md:grid-cols-3">
          <div>
            <h3 className="mb-2 text-sm font-bold">
              <span className="text-primary">JAPAN</span>-PRO
            </h3>
            <p className="text-[10px] leading-relaxed text-secondary-foreground/60">
              Công ty cổ phần nhân lực quốc tế JAPAN-PRO — đối tác tin cậy trong lĩnh vực XKLĐ Nhật Bản.
            </p>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-bold">Liên hệ</h4>
            <ul className="space-y-1.5 text-[10px] text-secondary-foreground/60">
              <li className="flex items-center gap-1.5">
                <Phone className="h-3 w-3 text-primary" /> 1900-xxxx
              </li>
              <li className="flex items-center gap-1.5">
                <Mail className="h-3 w-3 text-primary" /> info@japan-pro.vn
              </li>
              <li className="flex items-center gap-1.5">
                <MapPin className="h-3 w-3 text-primary" /> 123 Nguyễn Trãi, Thanh Xuân, Hà Nội
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-2 text-xs font-bold">Điều hướng</h4>
            <ul className="space-y-1.5 text-[10px] text-secondary-foreground/60">
              {["Trang chủ", "Đơn hàng", "Quy trình", "Liên hệ"].map((label) => (
                <li key={label}>
                  <a href={`#${label === "Trang chủ" ? "hero" : label === "Đơn hàng" ? "orders" : label === "Quy trình" ? "process" : "contact"}`} className="transition-colors hover:text-primary">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="container mt-6 border-t border-secondary-foreground/10 pt-4 text-center text-[9px] text-secondary-foreground/40">
          © 2026 JAPAN-PRO. All rights reserved.
        </div>
      </footer>

      {/* Bottom Navigation Bar - Mobile */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-around border-t border-border bg-card py-2 md:hidden">
        {navItems.map((item) => (
          <button
            key={item.href}
            onClick={() => scrollTo(item.href)}
            className="flex flex-col items-center gap-0.5 text-muted-foreground transition-colors hover:text-primary"
          >
            <item.icon className="h-4 w-4" />
            <span className="text-[9px]">{item.label}</span>
          </button>
        ))}
      </nav>
    </>
  );
};

export default Footer;
