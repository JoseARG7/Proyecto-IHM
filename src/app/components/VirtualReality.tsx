import { motion } from "motion/react";
import { Eye, Maximize, RotateCcw, Play, Upload, Image as ImageIcon } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

const vrFeatures = [
  {
    icon: Eye,
    title: "Visualización 3D de Materiales",
    description: "Visualiza cómo lucirán los diferentes materiales en tu proyecto antes de comprar"
  },
  {
    icon: Maximize,
    title: "Vista en Escala Real",
    description: "Proyecta los topes de granito o mármol en tu espacio en tamaño real"
  },
  {
    icon: RotateCcw,
    title: "Cambio de Materiales",
    description: "Prueba diferentes colores y texturas en tiempo real con un solo clic"
  }
];

export function VirtualReality() {
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="vr" className="py-20 px-4 bg-gradient-to-br from-zinc-950 via-stone-950 to-[#0f2922] text-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl mb-4"
          >
            Realidad Virtual
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-300"
          >
            Visualiza tu proyecto con diferentes materiales antes de instalarlo
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <ImageIcon className="w-6 h-6" />
                  Sube una Foto de tu Proyecto
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-gray-300 text-sm">
                  Carga una imagen de tu cocina o baño en estilo negativo (o foto normal) y visualiza cómo se verá con los diferentes materiales disponibles.
                </p>
                <div className="border-2 border-dashed border-white/30 rounded-lg p-6 text-center hover:border-white/50 transition-colors">
                  <label htmlFor="image-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-3 text-gray-300" />
                    <p className="text-sm text-gray-300 mb-2">
                      Haz clic para subir o arrastra una imagen aquí
                    </p>
                    <p className="text-xs text-gray-400">
                      PNG, JPG hasta 10MB
                    </p>
                    <input
                      id="image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
                {uploadedImage && (
                  <div className="relative aspect-video rounded-lg overflow-hidden">
                    <img src={uploadedImage} alt="Proyecto subido" className="w-full h-full object-cover" />
                  </div>
                )}
                <Button className="w-full bg-gradient-to-r from-[#234f42] to-[#2d6a58] hover:from-[#1a3c33] hover:to-[#234f42]">
                  Aplicar Materiales
                </Button>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="relative aspect-video rounded-lg overflow-hidden shadow-2xl">
              <ImageWithFallback
                src="https://www.lobostudio.es/wp-content/uploads/2021/11/vista-360o-2048x1024.jpg"
                alt="Visualización en Realidad Virtual"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent"></div>
              <motion.div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
                whileHover={{ scale: 1.1 }}
              >
                <Button size="lg" className="rounded-full w-16 h-16 bg-white/20 backdrop-blur-sm hover:bg-white/30">
                  <Play className="w-8 h-8" />
                </Button>
              </motion.div>
            </div>

            {vrFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="bg-white/10 backdrop-blur-sm border-white/20 text-white">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#234f42] to-[#2d6a58] rounded-lg flex items-center justify-center">
                          <Icon className="w-6 h-6" />
                        </div>
                        <CardTitle>{feature.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-300">{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <Button size="lg" className="bg-gradient-to-r from-[#234f42] to-[#2d6a58] hover:from-[#1a3c33] hover:to-[#234f42]">
            Iniciar Experiencia VR
          </Button>
        </motion.div>
      </div>
    </section>
  );
}