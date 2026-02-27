import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { mockOrders } from "@/data/mockOrders";
import { toast } from "sonner";
import {
  ArrowLeft,
  ArrowRight,
  MessageSquare,
  Phone,
  MessageCircle,
  CheckCircle2,
  Shield,
  Wrench,
  Utensils,
  Building2,
  Sprout,
} from "lucide-react";

const contactMethods = [
  {
    id: "zalo",
    icon: MessageSquare,
    title: "Zalo (Ưu tiên)",
    desc: "Nhận danh sách đơn hàng & tư vấn ngay",
    recommended: true,
  },
  {
    id: "phone",
    icon: Phone,
    title: "Gọi điện trực tiếp",
    desc: "Trao đổi kỹ hơn về hồ sơ và thủ tục",
  }
];

const industries = [
  { id: "co-khi", icon: Wrench, title: "Cơ khí", desc: "Chế tạo & Máy móc" },
  { id: "thuc-pham", icon: Utensils, title: "Thực phẩm", desc: "Chế biến & Đóng gói" },
  { id: "xay-dung", icon: Building2, title: "Xây dựng", desc: "Công trình & Nội thất" },
  { id: "nong-nghiep", icon: Sprout, title: "Nông nghiệp", desc: "Trồng trọt & Chăn nuôi" },
];

const ApplicationFlow = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [contactMethod, setContactMethod] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [birthYear, setBirthYear] = useState("");
  const [selectedIndustry, setSelectedIndustry] = useState("");

  const order = mockOrders.find((o) => o.id === id);
  const totalSteps = 3;

  const handleSubmit = () => {
    toast.success("Hồ sơ đã được gửi thành công! Chúng tôi sẽ liên hệ bạn trong 30 phút.");
    setTimeout(() => navigate("/"), 2000);
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background px-4 py-3">
        <button
          onClick={() => (step > 1 ? setStep(step - 1) : navigate(-1))}
          className="flex items-center gap-1 text-sm"
        >
          <ArrowLeft className="h-4 w-4" />
        </button>
        <h1 className="text-sm font-bold">
          {step === 1 ? "Ứng tuyển siêu tốc" : "Ứng tuyển Nhật Bản"}
        </h1>
        <span className="text-xs text-muted-foreground" />
      </div>

      {/* Progress */}
      <div className="px-4 pt-4">
        {step < 3 && (
          <div className="mb-1 flex items-center justify-between">
            <p className="text-[10px] font-bold text-muted-foreground">TIẾN ĐỘ ỨNG TUYỂN</p>
            <p className="text-xs font-bold text-primary">
              {step}/{totalSteps}
            </p>
          </div>
        )}
        {step === 3 && (
          <div className="mb-1 flex items-center justify-between">
            <p className="text-[10px] font-bold text-muted-foreground">BƯỚC CUỐI CÙNG</p>
            <div className="flex items-center gap-1">
              <span className="text-[10px] font-bold">Hoàn tất ứng tuyển</span>
              <span className="text-xs font-bold text-primary">100%</span>
            </div>
          </div>
        )}
        <div className="mb-6 h-1 w-full rounded-full bg-muted">
          <div
            className="h-1 rounded-full bg-primary transition-all duration-300"
            style={{ width: `${(step / totalSteps) * 100}%` }}
          />
        </div>
      </div>

      <div className="px-4 pb-28">
        {/* Step 1: Contact Method */}
        {step === 1 && (
          <div>
            <h2 className="text-center text-lg font-bold leading-tight">
              Bạn muốn chúng tôi liên lạc qua đâu?
            </h2>
            <p className="mb-6 mt-2 text-center text-xs text-muted-foreground">
              Chọn một phương thức để bắt đầu hành trình Nhật Bản
            </p>

            <div className="space-y-3">
              {contactMethods.map((method) => (
                <button
                  key={method.id}
                  onClick={() => setContactMethod(method.id)}
                  className={`flex w-full items-center gap-3 rounded-lg border p-4 text-left transition-all ${
                    contactMethod === method.id
                      ? "border-primary bg-primary/5"
                      : "border-border bg-card"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full ${
                      contactMethod === method.id ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground"
                    }`}
                  >
                    <method.icon className="h-4 w-4" />
                  </div>
                  <div className="flex-1">
                    <p className="text-xs font-bold">{method.title}</p>
                    <p className="text-[10px] text-muted-foreground">{method.desc}</p>
                  </div>
                  {contactMethod === method.id && (
                    <CheckCircle2 className="h-5 w-5 text-primary" />
                  )}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Step 2: Personal Info */}
        {step === 2 && (
          <div>
            <div className="mb-1 flex items-center justify-between">
              <p className="text-[10px] font-bold text-primary">Thông tin cá nhân</p>
              <p className="text-[10px] text-muted-foreground">Bước 2 / 3</p>
            </div>
            <h2 className="text-xl font-bold leading-tight">
              Bắt đầu hành trình <span className="text-primary">Nhật Bản</span>
            </h2>
            <p className="mb-6 mt-1 text-xs text-muted-foreground">
              Vui lòng điền thông tin chính xác để chúng tôi liên hệ hỗ trợ bạn sớm nhất.
            </p>

            <div className="space-y-4">
              <div className="space-y-1.5">
                <Label className="text-xs font-bold">HỌ VÀ TÊN</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Ví dụ: Nguyễn Văn A"
                  className="h-10 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold">SỐ ĐIỆN THOẠI</Label>
                <Input
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  type="tel"
                  placeholder="09-x xxx xxx"
                  className="h-10 text-xs"
                />
              </div>
              <div className="space-y-1.5">
                <Label className="text-xs font-bold">NĂM SINH</Label>
                <Input
                  value={birthYear}
                  onChange={(e) => setBirthYear(e.target.value)}
                  type="number"
                  placeholder="Ví dụ: 2000"
                  min={1970}
                  max={2008}
                  className="h-10 text-xs"
                />
              </div>
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-lg bg-muted p-3">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-green-600" />
              <p className="text-[10px] text-muted-foreground">
                Thông tin của bạn được bảo mật tuyệt đối theo tiêu chuẩn quốc tế.
              </p>
            </div>
          </div>
        )}

        {/* Step 3: Industry Selection */}
        {step === 3 && (
          <div>
            <div className="mb-4">
              <p className="flex items-center gap-1 text-[10px] text-muted-foreground">
                <CheckCircle2 className="h-3 w-3 text-green-600" />
                Hồ sơ của bạn đã sẵn sàng để gửi đi
              </p>
            </div>

            <h3 className="mb-1 text-sm font-bold">Ngành nghề bạn quan tâm</h3>
            <p className="mb-4 text-[10px] text-muted-foreground">
              Chọn ít nhất một ngành nghề để chúng tôi tư vấn tốt nhất cho bạn.
            </p>

            <div className="grid grid-cols-2 gap-3">
              {industries.map((ind) => (
                <button
                  key={ind.id}
                  onClick={() => setSelectedIndustry(ind.id)}
                  className={`flex flex-col items-center gap-2 rounded-lg border p-4 transition-all ${
                    selectedIndustry === ind.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card"
                  }`}
                >
                  <div
                    className={`flex h-10 w-10 items-center justify-center rounded-full ${
                      selectedIndustry === ind.id
                        ? "bg-primary-foreground/20"
                        : "bg-muted"
                    }`}
                  >
                    <ind.icon className={`h-5 w-5 ${selectedIndustry === ind.id ? "text-primary-foreground" : "text-muted-foreground"}`} />
                  </div>
                  <p className="text-xs font-bold">{ind.title}</p>
                  <p className={`text-[10px] ${selectedIndustry === ind.id ? "text-primary-foreground/70" : "text-muted-foreground"}`}>
                    {ind.desc}
                  </p>
                </button>
              ))}
            </div>

            <div className="mt-5 flex items-start gap-2 rounded-lg border border-destructive/20 bg-destructive/5 p-3">
              <Shield className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
              <p className="text-[10px] text-muted-foreground">
                Bằng cách nhấn "Gửi đơn", bạn đồng ý với các điều khoản bảo mật thông tin cá nhân của chúng tôi.
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card p-4">
        {step < 3 ? (
          <>
            <Button
              className="h-11 w-full gap-2 rounded-lg text-xs font-bold"
              disabled={(step === 1 && !contactMethod) || (step === 2 && (!name || !phone || !birthYear))}
              onClick={() => setStep(step + 1)}
            >
              Tiếp theo <ArrowRight className="h-4 w-4" />
            </Button>
            {step === 1 && (
              <p className="mt-2 text-center text-[10px] text-muted-foreground">
                Chỉ mất 30 giây để hoàn tất
              </p>
            )}
          </>
        ) : (
          <>
            <Button
              className="h-11 w-full gap-2 rounded-lg text-xs font-bold"
              disabled={!selectedIndustry}
              onClick={handleSubmit}
            >
              GỬI ĐƠN ỨNG TUYỂN <ArrowRight className="h-4 w-4" />
            </Button>
            <button
              className="mt-2 block w-full text-center text-[10px] text-muted-foreground underline"
              onClick={() => navigate("/")}
            >
              Lưu bản nháp và thoát
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default ApplicationFlow;
