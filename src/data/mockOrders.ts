export interface Order {
  id: string;
  title: string;
  industry: string;
  salary: string;
  salaryVND: string;
  location: string;
  quantity: number;
  departureDate: string;
  gender: string;
  age: string;
  image: string;
}

export const mockOrders: Order[] = [
  {
    id: "1",
    title: "Chế biến thực phẩm tại Chiba",
    industry: "Thực phẩm",
    salary: "170,000 ~ 200,000¥",
    salaryVND: "28 - 35 triệu",
    location: "Chiba, Nhật Bản",
    quantity: 15,
    departureDate: "Tháng 4/2026",
    gender: "Nam/Nữ",
    age: "18-30",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=400&h=250&fit=crop",
  },
  {
    id: "2",
    title: "Hàn xì cơ khí tại Osaka",
    industry: "Cơ khí",
    salary: "200,000 ~ 250,000¥",
    salaryVND: "35 - 45 triệu",
    location: "Osaka, Nhật Bản",
    quantity: 10,
    departureDate: "Tháng 5/2026",
    gender: "Nam",
    age: "20-35",
    image: "https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=400&h=250&fit=crop",
  },
  {
    id: "3",
    title: "Xây dựng cốp pha tại Tokyo",
    industry: "Xây dựng",
    salary: "220,000 ~ 280,000¥",
    salaryVND: "38 - 48 triệu",
    location: "Tokyo, Nhật Bản",
    quantity: 20,
    departureDate: "Tháng 3/2026",
    gender: "Nam",
    age: "20-35",
    image: "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=400&h=250&fit=crop",
  },
  {
    id: "4",
    title: "Nông nghiệp trồng trọt tại Hokkaido",
    industry: "Nông nghiệp",
    salary: "160,000 ~ 190,000¥",
    salaryVND: "27 - 33 triệu",
    location: "Hokkaido, Nhật Bản",
    quantity: 8,
    departureDate: "Tháng 6/2026",
    gender: "Nam/Nữ",
    age: "18-30",
    image: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?w=400&h=250&fit=crop",
  },
];
