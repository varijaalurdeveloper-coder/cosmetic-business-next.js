"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useCart } from "@/providers/CartProvider";
import { ShoppingCart } from "lucide-react";
import { ImageWithFallback } from "@/components/figma/ImageWithFallback";
import { toast } from "sonner";
import type { Product } from "@/types";

export default function ProductListClient() {
  const { addToCart } = useCart();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch("/api/products", { cache: "no-store" });
        const data = await res.json();

        setProducts(data.products || []);
      } catch (err) {
        console.error("Failed to load products", err);
        toast.error("Failed to load products");
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const categories = Array.from(new Set(products.map((p) => p.category)));

  const filteredProducts = selectedCategory
    ? products.filter((p) => p.category === selectedCategory)
    : products;

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    toast.success(`${product.name} added to cart!`);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading products...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F1E6D0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="mb-12">
          <h1 className="mb-4">Our Products</h1>
          <p className="mb-8 text-[#625B48]">
            Explore our complete range of organic cosmetic products
          </p>

          <div className="flex flex-wrap gap-3">
            <Button
              variant={selectedCategory === null ? "default" : "outline"}
              onClick={() => setSelectedCategory(null)}
              className={selectedCategory === null ? "bg-[#3C4F22] text-[#F8F1E3] hover:bg-[#263819]" : "border-[#3C4F22] bg-[#F8F1E3] text-[#3C4F22] hover:bg-[#E8D6B2]"}
            >
              All Products
            </Button>

            {categories.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                className={selectedCategory === category ? "bg-[#3C4F22] text-[#F8F1E3] hover:bg-[#263819]" : "border-[#3C4F22] bg-[#F8F1E3] text-[#3C4F22] hover:bg-[#E8D6B2]"}
              >
                {category
                  ?.split("-")
                  .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
                  .join(" ")}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProducts.map((product) => (
            <Card key={product.id} className="h-full border-[#DDC59A] bg-[#FCF8EF] shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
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
                <p className="mb-4 text-sm text-[#625B48]">{product.description}</p>

                {product.volume && (
                  <p className="mb-2 text-xs text-[#737220]">{product.volume}</p>
                )}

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
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <p className="mb-4 text-[#625B48]">No products found in this category</p>
            <Button onClick={() => setSelectedCategory(null)} className="bg-[#3C4F22] text-[#F8F1E3] hover:bg-[#263819]">
              View All Products
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
