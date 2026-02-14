import { motion } from "motion/react";
import { useState } from "react";
import { Bot, Sparkles, MessageSquare, Zap, Upload, Camera } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const aiFeatures = [
  {
    icon: Bot,
    title: "Análisis de Espacios",
    description: "Sube una foto de tu cocina o baño y recibe recomendaciones personalizadas"
  },
  {
    icon: Sparkles,
    title: "Sugerencias de Materiales",
    description: "IA especializada en diseño de interiores sugiere los mejores materiales"
  },
  {
    icon: Zap,
    title: "Mejoras Instantáneas",
    description: "Obtén ideas de mejoras y optimizaciones para tu espacio"
  }
];

const sampleResponses = [
  "¡Hola! Soy tu asistente especializado en granito y mármol. ¿En qué puedo ayudarte hoy?",
  "Basado en tu foto, recomiendo Granito Santa Cecilia para tu cocina. Sus tonos cálidos complementarían perfectamente tu mobiliario de madera.",
  "Para baños modernos como el tuyo, el Mármol Blanco Carrara sería ideal. Sus vetas elegantes añadirían sofisticación.",
  "Te sugiero considerar un backsplash en Cuarzo Blanco Zeus para combinar con tu tope de granito negro."
];

export function ArtificialIntelligence() {
  const [messages, setMessages] = useState<Array<{ text: string; isUser: boolean }>>([
    { text: sampleResponses[0], isUser: false }
  ]);
  const [input, setInput] = useState("");
  const [uploadedImage, setUploadedImage] = useState<string | null>(null);

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [...prev, { text: input, isUser: true }]);
    setInput("");

    // Simulate AI response
    setTimeout(() => {
      const randomResponse = sampleResponses[Math.floor(Math.random() * sampleResponses.length)];
      setMessages(prev => [...prev, { text: randomResponse, isUser: false }]);
    }, 1000);
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setUploadedImage(reader.result as string);
        setMessages(prev => [
          ...prev,
          { text: "He subido una foto de mi espacio", isUser: true },
          { text: "¡Excelente foto! Veo que tienes un espacio con mucho potencial. Basándome en tu estilo y distribución, te recomiendo usar Granito Negro Absoluto para el tope principal. Este material complementaría perfectamente los tonos neutros de tu espacio y es extremadamente duradero. Para el backsplash, sugiero Mármol Blanco Carrara que creará un contraste elegante. ¿Te gustaría conocer más detalles sobre estos materiales?", isUser: false }
        ]);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <section id="ai" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl mb-4"
          >
            Inteligencia Artificial
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-xl text-gray-600"
          >
            Asistente inteligente para recomendaciones personalizadas de materiales
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start mb-12">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-video rounded-lg overflow-hidden shadow-xl mb-8 relative">
              {uploadedImage ? (
                <img src={uploadedImage} alt="Espacio subido" className="w-full h-full object-cover" />
              ) : (
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1620086464194-5127366b51ea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBraXRjaGVuJTIwaW50ZXJpb3J8ZW58MXx8fHwxNzcwODI4NjUxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Ejemplo de cocina"
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <Card className="mb-6">
              <CardHeader>
                <CardTitle className="flex items-center gap-3">
                  <Camera className="w-6 h-6" />
                  Sube una Foto de tu Espacio
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4">
                  Carga una foto de tu cocina o baño y nuestra IA te sugerirá los mejores materiales y mejoras para tu proyecto.
                </p>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-[#234f42] transition-colors">
                  <label htmlFor="ai-image-upload" className="cursor-pointer">
                    <Upload className="w-12 h-12 mx-auto mb-3 text-gray-400" />
                    <p className="text-sm text-gray-600 mb-2">
                      Haz clic para subir una foto
                    </p>
                    <p className="text-xs text-gray-500">
                      PNG, JPG hasta 10MB
                    </p>
                    <input
                      id="ai-image-upload"
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleImageUpload}
                    />
                  </label>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 gap-4">
              {aiFeatures.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <Card className="hover:shadow-md transition-shadow">
                      <CardContent className="flex items-center gap-4 p-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-[#234f42] to-[#2d6a58] rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div>
                          <h3 className="text-sm mb-1">{feature.title}</h3>
                          <p className="text-sm text-gray-600">{feature.description}</p>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <Card className="h-[700px] flex flex-col">
              <CardHeader className="bg-gradient-to-r from-[#234f42] to-[#2d6a58] text-white">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-6 h-6" />
                  <CardTitle>Asistente Virtual de Materiales</CardTitle>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col p-0">
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.map((message, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex ${message.isUser ? 'justify-end' : 'justify-start'}`}
                    >
                      <div
                        className={`max-w-[80%] rounded-lg p-3 ${
                          message.isUser
                            ? 'bg-[#234f42] text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        {message.text}
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="border-t p-4">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Pregunta sobre materiales, estilos o instalación..."
                      value={input}
                      onChange={(e) => setInput(e.target.value)}
                      onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                    />
                    <Button onClick={handleSend}>
                      Enviar
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}