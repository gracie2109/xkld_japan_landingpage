import { MessageSquare, Stethoscope, Users, GraduationCap, Plane } from "lucide-react";

const steps = [
  { icon: MessageSquare, title: "Tư vấn & Sơ tuyển", desc: "Đánh giá hồ sơ, tư vấn ngành nghề phù hợp và năng lực." },
  { icon: Stethoscope, title: "Khám sức khỏe & Đào tạo nguồn", desc: "Kiểm tra sức khỏe theo chuẩn Nhật và bắt đầu học tiếng Nhật cơ bản." },
  { icon: Users, title: "Phỏng vấn đơn hàng", desc: "Phỏng vấn trực tiếp với nghiệp đoàn, xí nghiệp Nhật." },
  { icon: GraduationCap, title: "Đào tạo chuyên sâu", desc: "Học tiếng Nhật (N4/N3) và kỹ năng nghề tay nghề cao." },
  { icon: Plane, title: "Xuất cảnh & Làm việc", desc: "Hoàn thiện thủ tục, bay sang Nhật, bắt đầu công việc mới." },
];

const ProcessSteps = () => (
  <section id="process" className="bg-muted px-4 py-8 md:py-14">
    <div className="container">
      <h2 className="mb-1 text-sm font-bold md:text-base">
        Quy trình & Đăng ký
      </h2>
      <p className="mb-2 text-[11px] text-muted-foreground">
        Lộ trình 5 bước chinh phục ước mơ Nhật Bản
      </p>
      <p className="mb-8 text-[10px] text-muted-foreground">
        Cùng tìm hiểu quy trình từ ngày đầu tư vấn đến lúc bạn đặt chân tới Nhật.
      </p>

      <div className="relative space-y-4">
        {steps.map((step, i) => (
          <div key={step.title} className="flex items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-primary text-xs font-bold text-primary-foreground">
              {i + 1}
            </div>
            <div className="flex-1 rounded-lg border border-border bg-card p-3">
              <div className="flex items-center gap-2">
                <step.icon className="h-4 w-4 text-primary" />
                <h3 className="text-xs font-bold">Bước {i + 1}: {step.title}</h3>
              </div>
              <p className="mt-1 text-[10px] leading-relaxed text-muted-foreground">{step.desc}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Testimonial */}
      <div className="mt-8 rounded-lg border border-border bg-card p-4">
        <h3 className="mb-3 text-xs font-bold">Học viên đã xuất cảnh</h3>
        <div className="flex items-start gap-3">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-bold">
            NA
          </div>
          <div>
            <p className="text-xs font-bold">Nguyễn Văn An</p>
            <p className="mt-1 text-[10px] italic text-muted-foreground">
              "Công ty rất nhiệt tình, tỉ mỉ. Họ giúp mình cảm thấy yên tâm suốt quá trình."
            </p>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default ProcessSteps;
