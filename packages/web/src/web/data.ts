export type Product = {
  name: string;
  tagline: string;
  img: string;
  badge?: string;
};

export const readyToEat: Product[] = [
  { name: "Palak Paneer", tagline: "A delight, made with affection, awaits your enjoyment.", img: "/assets/Products/Product 1.jpg", badge: "Punjabi Style" },
  { name: "Shahi Paneer", tagline: "Crafted with care, with spices of royalty.", img: "/assets/Products/Product 2.jpg", badge: "Punjabi Style" },
  { name: "Kadhai Paneer", tagline: "Sizzling and wonderful — a “Paneer-ful” adventure.", img: "/assets/Products/Product 3.jpg", badge: "Delhi Style" },
  { name: "Aloo Mutter", tagline: "“Pea”rfect taste, spectacular flavours.", img: "/assets/Products/Product 4.jpg", badge: "Punjabi Style" },
  { name: "Dal Makhani", tagline: "A creamy dream for a perfect dance of flavours.", img: "/assets/Products/Product 5.jpg", badge: "Punjabi Style" },
  { name: "Chana Masala", tagline: "A masala affair — warm, tasty and a quick meal.", img: "/assets/Products/Product 6.jpg", badge: "North Indian" },
  { name: "Dal Tadka", tagline: "Give your taste buds a wonderful gift of spice bursts.", img: "/assets/Products/Product 7.jpg", badge: "Authentic Indian" },
  { name: "Pav Bhaji", tagline: "Making Mumbai’s delight spice up your plate!", img: "/assets/Products/Product 8.jpg", badge: "Mumbai Style" },
  { name: "Baingan Bharta", tagline: "Smoky charm and roasted flavours served for you!", img: "/assets/Products/Product 9.jpg", badge: "Indian Traditional" },
  { name: "Paneer Makhni", tagline: "A canvas of cream and spice, just right!", img: "/assets/Products/Product 10.jpg", badge: "Delhi Style" },
  { name: "Paneer Tikka Masala", tagline: "Sizzling marination served with love!", img: "/assets/Products/Product 11.jpg", badge: "Authentic Indian" },
];

export const frozen: Product[] = [
  { name: "Cheese Samosa", tagline: "A warm, cheesy hug in a crispy embrace.", img: "/assets/Products/Frozen/Frozen 1.jpg", badge: "8 Pieces" },
  { name: "Punjabi Samosa", tagline: "Same ol’ yummy taste — now frozen for you.", img: "/assets/Products/Frozen/Frozen 2.jpg", badge: "4 Pieces" },
  { name: "Aaloo Paratha", tagline: "Crispy, golden perfection with a spicy surprise inside!", img: "/assets/Products/Frozen/Frozen 3.jpg", badge: "4 Pieces" },
  { name: "Paneer Paratha", tagline: "Stuffed with yummy paneer, ready to bring comfort.", img: "/assets/Products/Frozen/Frozen 4.jpg", badge: "4 Pieces" },
  { name: "Mix Veg Paratha", tagline: "Wholesome goodness of veggies in every bite.", img: "/assets/Products/Frozen/Frozen 5.jpg", badge: "4 Pieces" },
  { name: "Onion Paratha", tagline: "Perfect balance of taste and spice in every morsel.", img: "/assets/Products/Frozen/Frozen 6.jpg", badge: "4 Pieces" },
];

export const stats = [
  { value: "4,200+", label: "Daily Meals Served", icon: "/assets/stats/food.svg" },
  { value: "3", label: "Outlets in Gujarat", icon: "/assets/stats/store.svg" },
  { value: "70+", label: "Employees", icon: "/assets/stats/employees.svg" },
  { value: "100 M+", label: "Revenue Generated", icon: "/assets/stats/revenue.svg" },
];

export const reviews = [
  {
    name: "Harsh Zala",
    role: "Working Professional",
    img: "/assets/Testimonials/HarshRaj.jpg",
    quote:
      "I can't express how convenient this brand has made my life. As a working professional with a hectic schedule, I often struggle to find time to cook healthy meals. The taste is just like homemade, and the convenience is unbeatable. Thank you for making my meals nutritious and stress-free!",
  },
  {
    name: "Preet Patel",
    role: "Home Chef",
    img: "/assets/Testimonials/Preet.jpg",
    quote:
      "Naira's ready-to-eat range tastes like it came straight out of my mother's kitchen. The Dal Makhani and Shahi Paneer are absolutely restaurant-quality. It's now a permanent fixture in my pantry.",
  },
  {
    name: "Jay Mehta",
    role: "Hostel Student",
    img: "/assets/Testimonials/Jay.jpg",
    quote:
      "Living away from home, these frozen parathas and samosas have been a lifesaver. Quick to make, genuinely delicious, and they actually taste authentic. Highly recommend to every student.",
  },
];

export const contact = {
  name: "Naira Food Works",
  company: "Unit of Naira Hospitality LLP",
  address:
    "C/O Mona Aluminium, Tejab Mill Compound, Ranmukteshwar Road, Pratapnagar, Vadodara - 390004, Gujarat, India",
  email: "pinak@nairahospitality.com",
  phone: "+91 8469525008",
};
