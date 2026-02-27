import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { toast } from "sonner";
import { ArrowRight } from "lucide-react";

const industries = ["Thực phẩm", "Cơ khí", "Xây dựng", "Nông nghiệp", "Điện tử", "Dệt may", "Khác"];

const ConsultForm = () => {
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      toast.success("Đăng ký thành công! Chúng tôi sẽ liên hệ bạn trong 15 phút.");
      (e.target as HTMLFormElement).reset();
    }, 800);
  };

  return (
    <section id="contact" className="bg-background px-4 py-8 md:py-14">
      <div className="container">
        <div className="mx-auto max-w-md rounded-lg border border-border bg-card p-5">
          <h2 className="text-sm font-bold">
            Nhận tư vấn lộ trình đi Nhật <span className="text-primary">miễn phí</span>
          </h2>
          <p className="mt-1 mb-5 text-[10px] text-muted-foreground">
            Để lại thông tin, chuyên viên sẽ liên hệ và tư vấn trong vòng 15 phút.
          </p>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div className="space-y-1">
              <Label htmlFor="name" className="text-[11px]">Họ và tên</Label>
              <Input id="name" placeholder="Ví dụ: Nguyễn Văn A" required className="h-9 text-xs" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1">
                <Label htmlFor="phone" className="text-[11px]">Số điện thoại</Label>
                <Input id="phone" type="tel" placeholder="090..." required className="h-9 text-xs" />
              </div>
              <div className="space-y-1">
                <Label htmlFor="year" className="text-[11px]">Năm sinh</Label>
                <Input id="year" type="number" placeholder="2000" min={1970} max={2008} required className="h-9 text-xs" />
              </div>
            </div>

            <div className="space-y-1">
              <Label className="text-[11px]">Ngành nghề quan tâm</Label>
              <Select required>
                <SelectTrigger className="h-9 text-xs">
                  <SelectValue placeholder="Cơ khí / Xây dựng" />
                </SelectTrigger>
                <SelectContent>
                  {industries.map((ind) => (
                    <SelectItem key={ind} value={ind} className="text-xs">
                      {ind}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <Button type="submit" size="lg" className="h-10 w-full gap-2 rounded-lg text-xs font-bold" disabled={loading}>
              <ArrowRight className="h-3.5 w-3.5" />
              {loading ? "Đang gửi..." : "ĐĂNG KÝ NGAY"}
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ConsultForm;
