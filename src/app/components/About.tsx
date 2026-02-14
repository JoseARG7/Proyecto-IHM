import { motion } from "motion/react";
import { Target, Eye, Award, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { ImageWithFallback } from "./figma/ImageWithFallback";

const stats = [
  { number: "20+", label: "Años de Experiencia" },
  { number: "2,500+", label: "Proyectos Completados" },
  { number: "50+", label: "Tipos de Materiales" },
  { number: "100%", label: "Satisfacción Garantizada" }
];

const values = [
  {
    icon: Award,
    title: "Calidad Premium",
    description: "Materiales de la más alta calidad importados directamente de las mejores canteras"
  },
  {
    icon: Users,
    title: "Servicio Especializado",
    description: "Arquitectos y vendedores expertos para asesorarte en cada etapa de tu proyecto"
  }
];

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Acerca de New Top C.A.</h2>
          <p className="text-xl text-gray-600">Líderes en topes de granito y mármol desde 2004</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div>
              <h3 className="text-2xl mb-4">Nuestra Historia</h3>
              <p className="text-gray-600 leading-relaxed">
                New Top C.A. nace en 2004 con la visión de transformar espacios a través de la belleza natural 
                del granito y mármol. Durante más de dos décadas, nos hemos especializado en la importación, 
                fabricación e instalación de topes de alta calidad para cocinas, baños y espacios comerciales. 
                Nuestro compromiso con la excelencia y la satisfacción del cliente nos ha posicionado como 
                referentes en el mercado de acabados en piedra natural.
              </p>
            </div>

            <Card className="bg-gradient-to-br from-[#ecfdf5] to-[#f0fdfa] border-none">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Target className="w-8 h-8 text-[#234f42]" />
                  <CardTitle className="text-xl">Misión</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Proveer soluciones integrales en topes de granito, mármol y cuarzo de la más alta calidad, 
                  combinando diseño, durabilidad y servicio personalizado. Nos comprometemos a transformar cada 
                  espacio en una obra de arte funcional, superando las expectativas de nuestros clientes con 
                  asesoría experta desde arquitectos y vendedores especializados.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#f0fdfa] to-[#ecfdf5] border-none">
              <CardHeader>
                <div className="flex items-center gap-3">
                  <Eye className="w-8 h-8 text-[#234f42]" />
                  <CardTitle className="text-xl">Visión</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-gray-700">
                  Ser la empresa líder en Venezuela en fabricación e instalación de topes de piedra natural, 
                  reconocida por nuestra innovación tecnológica, calidad excepcional y compromiso con el diseño 
                  sostenible. Aspiramos a expandir nuestros servicios a nivel regional, manteniendo siempre el 
                  sello de excelencia que nos caracteriza.
                </p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="aspect-square rounded-lg overflow-hidden shadow-xl">
              <ImageWithFallback
                src="https://www.focuspiedra.com/wp-content/uploads/2023/06/marmoleria-barbeito.jpg"
                alt="Taller New Top"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="text-4xl md:text-5xl bg-gradient-to-r from-[#234f42] to-[#2d6a58] bg-clip-text text-transparent mb-2">
                {stat.number}
              </div>
              <div className="text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        <div>
          <h3 className="text-3xl text-center mb-8">Nuestros Valores</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {values.map((value, index) => {
              const Icon = value.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className="h-full hover:shadow-lg transition-shadow">
                    <CardHeader>
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 bg-gradient-to-br from-[#234f42] to-[#2d6a58] rounded-lg flex items-center justify-center">
                          <Icon className="w-7 h-7 text-white" />
                        </div>
                        <CardTitle className="text-xl">{value.title}</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-gray-600">{value.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}