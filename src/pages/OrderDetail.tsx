import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockOrders } from "@/data/mockOrders";
import { ArrowLeft, Share2, Bookmark, MapPin, Users, Plane, Home, Shield, MessageSquare } from "lucide-react";

const tabs = ["MÔ TẢ", "QUYỀN LỢI", "YÊU CẦU", "ĐỊA ĐIỂM"];

const OrderDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("MÔ TẢ");

  const order = mockOrders.find((o) => o.id === id);

  if (!order) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-muted-foreground">Không tìm thấy đơn hàng.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pb-20">
      {/* Header */}
      <div className="sticky top-0 z-50 flex items-center justify-between border-b border-border bg-background px-4 py-3">
        <button onClick={() => navigate(-1)} className="flex items-center gap-1 text-sm font-medium">
          <ArrowLeft className="h-4 w-4" />
          Chi tiết đơn hàng
        </button>
        <div className="flex items-center gap-3">
          <Share2 className="h-4 w-4 text-muted-foreground" />
          <Bookmark className="h-4 w-4 text-muted-foreground" />
        </div>
      </div>

      {/* Hero Image */}
      <div className="relative h-48 overflow-hidden md:h-64">
        <img src={order.image} alt={order.title} className="h-full w-full object-cover" />
        <Badge className="absolute left-3 top-3 bg-primary text-[10px] font-bold text-primary-foreground">
          ĐANG TUYỂN GẤP
        </Badge>
      </div>

      {/* Order Info */}
      <div className="px-4 py-4">
        <h1 className="text-lg font-bold leading-tight">{order.title}</h1>

        <div className="mt-3 flex items-center gap-6">
          <div>
            <p className="text-[10px] text-muted-foreground">Lương cơ bản</p>
            <p className="text-base font-bold text-primary">{order.salary.split("~")[0].trim()}</p>
            <p className="text-[10px] text-muted-foreground">~{order.salaryVND} VNĐ</p>
          </div>
          <div>
            <p className="text-[10px] text-muted-foreground">Số lượng tuyển</p>
            <p className="text-base font-bold">{order.quantity} {order.gender}</p>
            <p className="text-[10px] text-green-600">● Hồ sơ mới</p>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-5 flex border-b border-border">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 pb-2 text-center text-[11px] font-bold transition-colors ${
                activeTab === tab
                  ? "border-b-2 border-primary text-primary"
                  : "text-muted-foreground"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        <div className="mt-4">
          {activeTab === "MÔ TẢ" && (
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                <Home className="h-3.5 w-3.5 text-primary" />
                Mô tả công việc
              </h3>
              <ul className="space-y-2 text-xs leading-relaxed text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Sơ chế rau củ, đóng gói khay thức ăn sẵn tại xưởng.
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Vận hành máy đóng gói tự động theo dây chuyền.
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Kiểm tra chất lượng sản phẩm cuối cùng trước khi xuất kho.
                </li>
              </ul>
            </div>
          )}

          {activeTab === "QUYỀN LỢI" && (
            <div className="space-y-3">
              <h3 className="flex items-center gap-1.5 text-xs font-bold text-primary">
                <span>🎁</span> Đãi ngộ đặc biệt
              </h3>
              {[
                { icon: Plane, title: "Vé máy bay", desc: "Hỗ trợ 100% vé khứ hồi" },
                { icon: Home, title: "Nhà ở & Ký túc xá", desc: "Miễn phí 6 tháng đầu tiên" },
                { icon: Shield, title: "Bảo hiểm", desc: "Theo đúng luật pháp Nhật Bản" },
              ].map((item) => (
                <div key={item.title} className="flex items-center gap-3 rounded-lg border border-border bg-card p-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <div>
                    <p className="text-xs font-bold">{item.title}</p>
                    <p className="text-[10px] text-muted-foreground">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "YÊU CẦU" && (
            <div>
              <h3 className="mb-2 text-xs font-bold">Yêu cầu ứng viên</h3>
              <ul className="space-y-2 text-xs text-muted-foreground">
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Nam/Nữ, tuổi {order.age}
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Sức khỏe tốt, không bệnh truyền nhiễm
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Chăm chỉ, chịu khó, có tinh thần trách nhiệm
                </li>
                <li className="flex items-start gap-1.5">
                  <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  Không yêu cầu tiếng Nhật (được đào tạo)
                </li>
              </ul>
            </div>
          )}

          {activeTab === "ĐỊA ĐIỂM" && (
            <div>
              <h3 className="mb-2 flex items-center gap-1.5 text-xs font-bold">
                <MapPin className="h-3.5 w-3.5 text-primary" />
                Vị trí làm việc
              </h3>
              <div className="overflow-hidden rounded-lg border border-border bg-muted">
                <div className="flex h-40 items-center justify-center bg-muted text-xs text-muted-foreground">
                  🗺️ Bản đồ {order.location}
                </div>
              </div>
              <button className="mt-2 flex items-center gap-1 text-xs text-primary">
                <MapPin className="h-3 w-3" />
                Xem trên bản đồ {order.location.split(",")[0]}
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 right-0 z-50 border-t border-border bg-card p-3">
        <div className="flex items-center gap-3">
          <button className="flex h-10 w-10 items-center justify-center rounded-lg border border-border text-primary">
            <MessageSquare className="h-4 w-4" />
          </button>
          <Button
            className="h-10 flex-1 gap-2 rounded-lg text-xs font-bold"
            onClick={() => navigate(`/apply/${order.id}`)}
          >
            ỨNG TUYỂN NGAY →
          </Button>
        </div>
      </div>
    </div>
  );
};

export default OrderDetail;
