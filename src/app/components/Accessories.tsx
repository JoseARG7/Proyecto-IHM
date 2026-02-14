import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { Droplet, Wind, Thermometer, Settings, Zap, Shield } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

const accessories = [
  {
    id: 1,
    name: "Grifería Premium Cocina",
    price: "$280",
    icon: Droplet,
    image: "https://images.unsplash.com/photo-1769763828411-eb09bb05d97f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwc2luayUyMGZhdWNldCUyMG1vZGVybnxlbnwxfHx8fDE3NzA5MTI2MDJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Grifería extraíble de acero inoxidable con tecnología anti-goteo"
  },
  {
    id: 2,
    name: "Fregadero Bajo Mármol",
    price: "$350",
    icon: Settings,
    image: "https://images.unsplash.com/photo-1595428774862-a79ab68dbabb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYXRocm9vbSUyMHNpbmslMjBtb2Rlcm58ZW58MXx8fHwxNzcwODIzNjg3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Fregadero de acero inoxidable para instalación bajo encimera"
  },
  {
    id: 3,
    name: "Sistema de Sellado",
    price: "$45",
    icon: Shield,
    image: "https://live-catalog-cdn.jwwinco.com/catalog-images/winco/24703ba5fd688d86e31b8ce115988af3/GN-2181-Esquinas-de-perfil-de-sellado-para-proteccion-de-bordes-material-NBR-EPDM-Certificacion-UL-Perfil-del-sello-superior.jpg",
    description: "Sellador premium para protección de juntas y bordes de topes"
  },
  {
    id: 4,
    name: "Kit de Ventilación",
    price: "$180",
    icon: Wind,
    image: "https://m.media-amazon.com/images/I/61lxRDHbTUL._AC_SL1000_.jpg",
    description: "Sistema de ventilación bajo tope para cocina moderna"
  },
  {
    id: 5,
    name: "Calentador de Agua",
    price: "$420",
    icon: Thermometer,
    image: "https://http2.mlstatic.com/D_NQ_NP_624531-MLU74536637098_022024-O-llave-electrica-lavaplatos-calentador-de-agua-calientecocina.webp",
    description: "Calentador instantáneo de agua para instalación bajo tope"
  },
  {
    id: 6,
    name: "Toma Corriente Empotrable",
    price: "$95",
    icon: Zap,
    image: "https://m.media-amazon.com/images/I/61kocrZ6SZL._AC_SL1500_.jpg",
    description: "Toma corriente retráctil para instalación en topes de cocina"
  }
];

export function Accessories() {
  return (
    <section id="accessories" className="py-20 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Accesorios y Complementos</h2>
          <p className="text-xl text-gray-600">Todo lo que necesitas para completar tu proyecto</p>
        </div>

        <div className="px-4 md:px-12">
          <Carousel
            opts={{
              align: "start",
              loop: true,
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-4">
              {accessories.map((accessory) => {
                const Icon = accessory.icon;
                return (
                  <CarouselItem key={accessory.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                    <Card className="hover:shadow-lg transition-shadow h-full">
                      <div className="aspect-video overflow-hidden bg-gray-100">
                        <ImageWithFallback
                          src={accessory.image}
                          alt={accessory.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <CardHeader className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 bg-[#ecfdf5] rounded-lg flex items-center justify-center">
                            <Icon className="w-4 h-4 text-[#234f42]" />
                          </div>
                          <div>
                            <CardTitle className="text-base">{accessory.name}</CardTitle>
                            <p className="text-sm font-bold">{accessory.price}</p>
                          </div>
                        </div>
                      </CardHeader>
                      <CardContent className="p-4 pt-0">
                        <p className="text-gray-600 text-xs mb-3 line-clamp-2">{accessory.description}</p>
                        <Button className="w-full h-8 text-xs" variant="outline">
                          Ver Detalles
                        </Button>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </div>
    </section>
  );
}