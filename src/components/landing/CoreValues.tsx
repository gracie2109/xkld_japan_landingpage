import { Eye, Wallet, Plane } from "lucide-react";

const values = [
  {
    icon: Eye,
    title: "Minh bạch",
    desc: "Hợp đồng rõ ràng, không phát sinh chi phí ngoài quy định.",
  },
  {
    icon: Wallet,
    title: "Phí thấp",
    desc: "Hỗ trợ vay vốn ngân hàng và trả gốc từ lương đi Nhật.",
  },
  {
    icon: Plane,
    title: "Bay nhanh",
    desc: "Thủ tục gọn lẹ, xuất cảnh sớm nhất từ 4-6 tháng.",
  },
];

const CoreValues = () => (
  <section className="border-b border-border bg-background px-4 py-8 md:py-14">
    <div className="container">
      <h2 className="mb-1 text-center text-sm font-bold md:text-base">
        Giá Trị Cốt Lõi
      </h2>
      <div className="mt-6 space-y-4 md:grid md:grid-cols-3 md:gap-4 md:space-y-0">
        {values.map((v) => (
          <div
            key={v.title}
            className="flex items-start gap-3 rounded-lg border border-border bg-card p-4"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <v.icon className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-xs font-bold">{v.title}</h3>
              <p className="mt-0.5 text-[11px] leading-relaxed text-muted-foreground">{v.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default CoreValues;
