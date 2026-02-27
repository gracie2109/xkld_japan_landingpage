import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const HeroBanner = () => {
  const scrollTo = (id: string) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-secondary px-4 pb-10 pt-8 text-secondary-foreground md:py-24"
    >
      {/* Decorative circles */}
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-primary/10" />
      <div className="absolute -bottom-12 -left-12 h-40 w-40 rounded-full bg-primary/5" />

      <div className="container relative z-10 flex flex-col items-start gap-5 text-left">
        <span className="inline-block rounded-full bg-primary/15 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-primary">
          Ưu tiên hàng đầu Việt Nam
        </span>

        <h1 className="max-w-md text-2xl font-bold leading-tight tracking-tight md:max-w-2xl md:text-4xl">
          Khởi đầu sự nghiệp{" "}
          <br className="hidden md:block" />
          tại <span className="text-primary">Nhật Bản</span> - Lương tới{" "}
          <span className="text-primary">45 Triệu</span>
        </h1>

        <p className="max-w-md text-xs leading-relaxed text-secondary-foreground/60 md:text-sm">
          Đồng hành cùng bạn chinh phục giấc mơ Nhật Bản với quy trình chuyên nghiệp, minh bạch và tận tâm nhất.
        </p>

        <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
          <Button
            size="lg"
            className="h-11 gap-2 rounded-lg text-xs font-bold shadow-md"
            onClick={() => scrollTo("#contact")}
          >
            Đăng ký tư vấn ngay
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="h-11 gap-2 rounded-lg border-secondary-foreground/20 text-xs text-secondary-foreground bg-secondary-foreground/10"
            onClick={() => scrollTo("#orders")}
          >
            Xem đơn hàng mới
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
