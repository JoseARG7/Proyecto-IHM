import { useState } from "react";
import { X } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

const galleryImages = [
  {
    id: 1,
    url: "https://www.granitosybarroshidalgo.com/wp-content/uploads/muebles-de-ba%C3%B1o-con-granito-santa-cecilia-ligth.jpg",
    title: "Granito Santa Cecilia - Cocina"
  },
  {
    id: 2,
    url: "https://catemar.com.ve/wp-content/uploads/2024/09/MARMOL-BLANCO-CARRARA-3-1536x969.jpeg.webp",
    title: "Mármol Blanco Carrara - Textura"
  },
  {
    id: 3,
    url: "https://marbresrustey.com/wp-content/uploads/2024/11/Calacatta-Gold-Nature-1080x675.png",
    title: "Mármol Calacatta Gold - Elegante"
  },
  {
    id: 4,
    url: "https://pietra.mx/wp/wp-content/uploads/2024/09/9e1e3493afac7a04cdf56792809799c2.jpg",
    title: "Granito Negro Absoluto - Moderno"
  },
  {
    id: 5,
    url: "https://catemar.com.co/wp-content/uploads/2024/03/Azul-Bahia-01-01.jpg",
    title: "Granito Azul Bahía - Textura"
  },
  {
    id: 6,
    url: "https://granitoycuarzo.mx/wp-content/uploads/2019/05/52db98e9-020d-4cb4-8a80f68996649384.jpg",
    title: "Cuarzo Blanco Zeus - Cocina Moderna"
  },
  {
    id: 7,
    url: "https://images.unsplash.com/photo-1714860534425-7ce04e013dec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBraXRjaGVuJTIwZGVzaWdufGVufDF8fHx8MTc3MDkwOTA0N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Diseño de Cocina Contemporánea"
  },
  {
    id: 8,
    url: "https://images.unsplash.com/photo-1695191388218-f6259600223f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxraXRjaGVuJTIwYmFja3NwbGFzaCUyMHRpbGV8ZW58MXx8fHwxNzcwOTEyNjA3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Backsplash de Cocina"
  },
  {
    id: 9,
    url: "https://images.unsplash.com/photo-1763076470404-23554ef26747?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXJibGUlMjBzdG9uZSUyMHNhbXBsZXN8ZW58MXx8fHwxNzcwOTEyNjA2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    title: "Muestras de Mármol"
  }
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Galería de Materiales</h2>
          <p className="text-xl text-gray-600">Descubre la belleza y variedad de nuestros colores y texturas</p>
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
              {galleryImages.map((image) => (
                <CarouselItem key={image.id} className="pl-4 md:basis-1/2 lg:basis-1/4">
                  <div
                    className="relative group cursor-pointer overflow-hidden rounded-lg aspect-square"
                    onClick={() => setSelectedImage(image)}
                  >
                    <ImageWithFallback
                      src={image.url}
                      alt={image.title}
                      className="w-full h-full object-cover transition-transform group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end">
                      <p className="text-white p-4 text-sm">{image.title}</p>
                    </div>
                  </div>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>

        {selectedImage && (
          <div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-4 right-4 text-white hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <div className="max-w-5xl max-h-[90vh]">
              <ImageWithFallback
                src={selectedImage.url}
                alt={selectedImage.title}
                className="max-w-full max-h-[90vh] object-contain"
              />
              <p className="text-white text-center mt-4 text-xl">{selectedImage.title}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}