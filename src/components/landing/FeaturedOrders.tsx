import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { mockOrders } from "@/data/mockOrders";
import { MapPin, Users, Calendar, ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

const industryColor: Record<string, string> = {
  "Thực phẩm": "bg-accent/20 text-accent-foreground",
  "Cơ khí": "bg-primary/10 text-primary",
  "Xây dựng": "bg-secondary/80 text-secondary-foreground",
  "Nông nghiệp": "bg-green-100 text-green-800",
};

const FeaturedOrders = () => {
  const navigate = useNavigate();

  return (
    <section id="orders" className="bg-background px-4 py-8 md:py-14">
      <div className="container">
        <h2 className="mb-1 text-sm font-bold md:text-base">
          Đơn hàng tiêu điểm
        </h2>
        <p className="mb-6 text-[11px] text-muted-foreground">
          Các đơn hàng mới nhất, lương cao, bay nhanh
        </p>

        <div className="space-y-4 md:grid md:grid-cols-2 md:gap-4 md:space-y-0 lg:grid-cols-4">
          {mockOrders.map((order) => (
            <div key={order.id} className="group overflow-hidden rounded-lg border border-border bg-card transition-shadow hover:shadow-md">
              <div className="relative h-32 overflow-hidden">
                <img
                  src={order.image}
                  alt={order.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  loading="lazy"
                />
                <Badge className={`absolute left-2 top-2 text-[10px] ${industryColor[order.industry] ?? ""}`}>
                  {order.industry}
                </Badge>
                <span className="absolute bottom-2 right-2 rounded bg-secondary/80 px-1.5 py-0.5 text-[9px] text-secondary-foreground">
                  📍 {order.location.split(",")[0]}
                </span>
              </div>
              <div className="space-y-2 p-3">
                <h3 className="text-xs font-bold leading-snug">{order.title}</h3>
                <p className="text-sm font-bold text-primary">{order.salary}</p>
                <p className="text-[10px] text-muted-foreground">~{order.salaryVND} VNĐ</p>
                <div className="flex flex-wrap gap-2 text-[10px] text-muted-foreground">
                  <span className="inline-flex items-center gap-0.5">
                    <Calendar className="h-3 w-3" /> {order.departureDate}
                  </span>
                  <span className="inline-flex items-center gap-0.5">
                    <Users className="h-3 w-3" /> {order.quantity} người
                  </span>
                </div>
                <div className="flex gap-2 pt-1">
                  <Button
                    variant="outline"
                    size="sm"
                    className="h-7 flex-1 rounded text-[10px]"
                    onClick={() => navigate(`/order/${order.id}`)}
                  >
                    Chi tiết
                  </Button>
                  <Button
                    size="sm"
                    className="h-7 flex-1 rounded text-[10px]"
                    onClick={() => navigate(`/apply/${order.id}`)}
                  >
                    Ứng tuyển ngay
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 text-center">
          <Button variant="link" className="gap-1 text-xs text-primary">
            Xem thêm đơn hàng <ArrowRight className="h-3 w-3" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedOrders;
