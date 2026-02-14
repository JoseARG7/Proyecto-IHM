import { ShoppingCart, Search } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

const products = [
  {
    id: 1,
    name: "Granito Negro Absoluto",
    category: "Granito",
    price: "$85/pie²",
    stock: 45,
    image: "https://pietra.mx/wp/wp-content/uploads/2024/09/9e1e3493afac7a04cdf56792809799c2.jpg",
    description: "Elegante granito negro profundo, ideal para cocinas modernas y contemporáneas"
  },
  {
    id: 2,
    name: "Mármol Blanco Carrara",
    category: "Mármol",
    price: "$120/pie²",
    stock: 30,
    image: "https://catemar.com.ve/wp-content/uploads/2024/09/MARMOL-BLANCO-CARRARA-3-1536x969.jpeg.webp",
    description: "Mármol clásico italiano con vetas grises suaves, perfecto para baños de lujo"
  },
  {
    id: 3,
    name: "Granito Santa Cecilia",
    category: "Granito",
    price: "$75/pie²",
    stock: 52,
    image: "https://www.granitosybarroshidalgo.com/wp-content/uploads/muebles-de-ba%C3%B1o-con-granito-santa-cecilia-ligth.jpg",
    description: "Granito con tonos dorados y marrones cálidos, muy versátil y resistente"
  },
  {
    id: 4,
    name: "Cuarzo Blanco Zeus",
    category: "Cuarzo",
    price: "$95/pie²",
    stock: 38,
    image: "https://granitoycuarzo.mx/wp-content/uploads/2019/05/52db98e9-020d-4cb4-8a80f68996649384.jpg",
    description: "Cuarzo engineered con apariencia de mármol, bajo mantenimiento"
  },
  {
    id: 5,
    name: "Granito Azul Bahía",
    category: "Granito",
    price: "$110/pie²",
    stock: 25,
    image: "https://catemar.com.co/wp-content/uploads/2024/03/Azul-Bahia-01-01.jpg",
    description: "Granito exótico con tonos azules únicos, para espacios exclusivos"
  },
  {
    id: 6,
    name: "Mármol Calacatta Gold",
    category: "Mármol",
    price: "$150/pie²",
    stock: 18,
    image: "https://marbresrustey.com/wp-content/uploads/2024/11/Calacatta-Gold-Nature-1080x675.png",
    description: "Mármol premium con vetas doradas dramáticas, máxima elegancia"
  }
];

export function Inventory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Todos");

  const categories = ["Todos", ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Todos" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <section id="inventory" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Inventario de Materiales</h2>
          <p className="text-xl text-gray-600">Explora nuestra selección premium de granito, mármol y cuarzo</p>
        </div>

        <div className="mb-8 flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            <Input
              type="text"
              placeholder="Buscar materiales..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map(category => (
              <Button
                key={category}
                variant={selectedCategory === category ? "default" : "outline"}
                onClick={() => setSelectedCategory(category)}
                size="sm"
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        {filteredProducts.length > 0 ? (
          <div className="px-4 md:px-12">
            <Carousel
              opts={{
                align: "start",
                loop: true,
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {filteredProducts.map((product) => (
                  <CarouselItem key={product.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                    <Card className="overflow-hidden hover:shadow-lg transition-shadow h-full">
                      <div className="aspect-square overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover hover:scale-105 transition-transform"
                        />
                      </div>
                      <CardHeader className="p-4">
                        <div className="flex justify-between items-start">
                          <CardTitle className="text-base font-semibold">{product.name}</CardTitle>
                          <Badge variant="secondary" className="text-[10px] px-1.5">{product.category}</Badge>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-gray-600 text-xs mb-3 line-clamp-2">{product.description}</p>
                        <div className="flex justify-between items-center">
                          <span className="text-sm font-bold">{product.price}</span>
                          <span className="text-xs text-gray-500">Stock: {product.stock}</span>
                        </div>
                      </CardContent>
                      <CardFooter className="p-4 pt-0">
                        <Button className="w-full h-8 text-xs" size="sm">
                          <ShoppingCart className="w-3 h-3 mr-2" />
                          Muestra
                        </Button>
                      </CardFooter>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        ) : (
          <div className="text-center py-12">
            <p className="text-gray-500 text-lg">No se encontraron materiales</p>
          </div>
        )}

      </div>
    </section>
  );
}