"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { useCart } from "@/providers/CartProvider";
import { ShoppingCart, Leaf, Heart, Star, Shield } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { toast } from "sonner";
import { Product } from "@/types";

export default function HomePageClient() {
  const { addToCart } = useCart();

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        console.log("📡 Fetching homepage products...");

        const res = await fetch("/api/products", { cache: "no-store" });
        const data = await res.json();

        console.log("✅ Homepage products:", data);

        setProducts(data.products || []);
      } catch (err) {
        console.error("❌ Fetch error:", err);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  const displayProducts = products;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <section className="relative h-[600px] bg-gradient-to-r from-[#F8F1E3] to-[#DDC59A]">
        <div className="absolute inset-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1722934797829-5c60280d05af?crop=entropy&cs=tinysrgb&fit=max&fm=webp&q=85&w=1920"
            alt="Organic Cosmetics"
            className="w-full h-full object-cover"
            width={1920}
            height={1200}
          />
          <div className="absolute inset-0 bg-[#263819]/55"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-full flex items-center">
          <div className="max-w-2xl">
            <h1 className="mb-6 text-white drop-shadow-lg">
              100% Organic Handmade Cosmetics
            </h1>
            <p className="mb-8 text-white drop-shadow-md text-lg">
              Discover the power of nature with our carefully crafted organic
              beauty products.
            </p>

            <div className="flex space-x-4">
              <Link href="/products">
                <Button size="lg" className="bg-[#3C4F22] text-[#F8F1E3] hover:bg-[#263819]">
                  Shop Now
                </Button>
              </Link>

              <Link href="/about">
                <Button size="lg" variant="outline">
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F8F1E3] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#E8D6B2]">
                <Leaf className="h-10 w-10 text-[#3C4F22]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#263819]">100% Organic</h3>
              <p className="text-[#625B48]">All natural ingredients</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#E8D6B2]">
                <Heart className="h-10 w-10 text-[#A97630]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#263819]">Handmade</h3>
              <p className="text-[#625B48]">Crafted with care</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#E8D6B2]">
                <Star className="h-10 w-10 text-[#737220]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#263819]">Chemical Free</h3>
              <p className="text-[#625B48]">No harmful chemicals</p>
            </div>

            <div className="flex flex-col items-center text-center">
              <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-[#E8D6B2]">
                <Shield className="h-10 w-10 text-[#C46323]" />
              </div>
              <h3 className="mb-2 text-lg font-semibold text-[#263819]">Tested & Safe</h3>
              <p className="text-[#625B48]">Quality assured</p>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#EDDAB4] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-[0.3em] text-[#A97630]">
                Why Choose Rima Cosmetics?
              </p>
              <h2 className="mt-4 mb-6 max-w-xl">
                At Rima Cosmetics, we believe in the power of nature.
              </h2>
              <p className="mb-6 text-[#625B48]">
                Our products are carefully handcrafted using 100% organic ingredients, ensuring that you get the best for your skin.
              </p>
              <p className="mb-8 text-[#625B48]">
                Every product is made with love and care by our founder Mounica MK, who is passionate about creating safe, effective, and natural beauty solutions.
              </p>
              <Link href="/about">
                <Button size="lg" className="bg-[#3C4F22] text-[#F8F1E3] hover:bg-[#263819]">
                  Learn More About Us
                </Button>
              </Link>
            </div>

            <div className="overflow-hidden rounded-xl border border-[#DDC59A] bg-[#F8F1E3] shadow-sm">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1634906345513-3fef37b28ae6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&w=800"
                alt="Handmade organic soap"
                className="h-full w-full object-cover"
                width={800}
                height={600}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#F1E6D0] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="mb-4">Our Products</h2>
            <p className="text-[#625B48]">
              Explore our range of organic cosmetic products
            </p>
          </div>

          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent>
              {displayProducts.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="md:basis-1/2 lg:basis-1/4"
                >
                  <Card className="h-full border-[#DDC59A] bg-[#FCF8EF] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
                    <CardContent className="p-4">
                      <div className="mb-4 aspect-square overflow-hidden rounded-lg bg-[#F1E6D0]">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-contain hover:scale-105 transition-transform"
                          width={400}
                          height={400}
                        />
                      </div>

                      <h3 className="mb-2">{product.name}</h3>

                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-[#885B1F]">₹{product.price}</span>

                        <Button
                          size="sm"
                          onClick={() => handleAddToCart(product)}
                          className="bg-[#3C4F22] text-[#F8F1E3] hover:bg-[#263819]"
                        >
                          <ShoppingCart className="h-4 w-4 mr-1" />
                          Add
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>

            <CarouselPrevious />
            <CarouselNext />
          </Carousel>

          <div className="text-center mt-8">
            <Link href="/products">
              <Button size="lg" variant="outline">
                View All Products
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
