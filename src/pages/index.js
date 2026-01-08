import Header from "../components/Header";
import Hero from "../components/Hero";
import ProductLayout from "../components/ProductLayout";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <ProductLayout
        products={[
          {
            id: 1,
            name: "BAG",
            image: "/images/p1.jpg",
            outOfStock: false,
          },
          {
            id: 2,
            name: "Teddy Bear",
            image: "/images/p2.jpg",
            outOfStock: true,
          },
          {
            id: 3,
            name: "PRODUCT NAME",
            image: "/images/p3.jpg",
            outOfStock: false,
          },
          {
            id: 4,
            name: "PRODUCT NAME",
            image: "/images/p4.jpg",
            outOfStock: false,
          },
          {
            id: 5,
            name: "PRODUCT NAME",
            image: "/images/p5.jpg",
            outOfStock: false,
          },
          {
            id: 6,
            name: "PRODUCT NAME",
            image: "/images/p6.jpg",
            outOfStock: false,
          },
          {
            id: 7,
            name: "PRODUCT NAME",
            image: "/images/p7.jpg",
            outOfStock: false,
          },
          {
            id: 8,
            name: "PRODUCT NAME",
            image: "/images/p1.jpg",
            outOfStock: true,
          },
          {
            id: 9,
            name: "PRODUCT NAME",
            image: "/images/p2.jpg",
            outOfStock: false,
          },
        ]}
      />
      <Footer />
    </>
  );
}
