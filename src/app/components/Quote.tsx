import { useState } from "react";
import { FileText, Send, CheckCircle } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Label } from "./ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export function Quote() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    address: "",
    materialType: "",
    projectType: "",
    area: "",
    message: ""
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        email: "",
        phone: "",
        address: "",
        materialType: "",
        projectType: "",
        area: "",
        message: ""
      });
    }, 3000);
  };

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  return (
    <section id="quote" className="py-20 px-4 bg-gradient-to-br from-[#ecfdf5] to-[#f0fdfa]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-4xl mb-4">Cotizaciones de Proyectos</h2>
          <p className="text-xl text-gray-600">Obtén un presupuesto personalizado para tu proyecto de topes</p>
        </div>

        {submitted ? (
          <Card className="text-center p-12">
            <div className="flex flex-col items-center gap-4">
              <div className="w-20 h-20 bg-[#ecfdf5] rounded-full flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-[#234f42]" />
              </div>
              <h3 className="text-2xl">¡Cotización Enviada!</h3>
              <p className="text-gray-600">
                Gracias por tu solicitud. Nuestro equipo de arquitectos y vendedores se pondrá en contacto contigo en las próximas 24 horas con una cotización detallada.
              </p>
            </div>
          </Card>
        ) : (
          <Card>
            <CardHeader className="bg-gradient-to-r from-[#234f42] to-[#2d6a58] text-white">
              <div className="flex items-center gap-3">
                <FileText className="w-6 h-6" />
                <CardTitle>Formulario de Cotización</CardTitle>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nombre Completo *</Label>
                    <Input
                      id="name"
                      required
                      value={formData.name}
                      onChange={(e) => handleChange('name', e.target.value)}
                      placeholder="Juan Pérez"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="email">Correo Electrónico *</Label>
                    <Input
                      id="email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      placeholder="juan@ejemplo.com"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Teléfono *</Label>
                    <Input
                      id="phone"
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+58 424 1234567"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="address">Dirección del Proyecto</Label>
                    <Input
                      id="address"
                      value={formData.address}
                      onChange={(e) => handleChange('address', e.target.value)}
                      placeholder="Caracas, Venezuela"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="materialType">Tipo de Material *</Label>
                    <Select
                      required
                      value={formData.materialType}
                      onValueChange={(value) => handleChange('materialType', value)}
                    >
                      <SelectTrigger id="materialType">
                        <SelectValue placeholder="Seleccionar material" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="granito-negro">Granito Negro Absoluto</SelectItem>
                        <SelectItem value="marmol-carrara">Mármol Blanco Carrara</SelectItem>
                        <SelectItem value="granito-santa-cecilia">Granito Santa Cecilia</SelectItem>
                        <SelectItem value="cuarzo-zeus">Cuarzo Blanco Zeus</SelectItem>
                        <SelectItem value="granito-azul">Granito Azul Bahía</SelectItem>
                        <SelectItem value="marmol-calacatta">Mármol Calacatta Gold</SelectItem>
                        <SelectItem value="otro">Otro / Consultar</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="projectType">Tipo de Proyecto *</Label>
                    <Select
                      required
                      value={formData.projectType}
                      onValueChange={(value) => handleChange('projectType', value)}
                    >
                      <SelectTrigger id="projectType">
                        <SelectValue placeholder="Seleccionar proyecto" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="cocina">Tope de Cocina</SelectItem>
                        <SelectItem value="bano">Tope de Baño</SelectItem>
                        <SelectItem value="isla">Isla de Cocina</SelectItem>
                        <SelectItem value="backsplash">Backsplash</SelectItem>
                        <SelectItem value="barra">Barra / Counter</SelectItem>
                        <SelectItem value="completo">Proyecto Completo</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="area">Área Aproximada (pies cuadrados)</Label>
                    <Input
                      id="area"
                      type="number"
                      min="1"
                      value={formData.area}
                      onChange={(e) => handleChange('area', e.target.value)}
                      placeholder="25"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Detalles del Proyecto *</Label>
                  <Textarea
                    id="message"
                    required
                    value={formData.message}
                    onChange={(e) => handleChange('message', e.target.value)}
                    placeholder="Describe tu proyecto: dimensiones, estilo deseado, si necesitas instalación, accesorios adicionales, etc."
                    rows={5}
                  />
                </div>

                <Button type="submit" size="lg" className="w-full">
                  <Send className="w-4 h-4 mr-2" />
                  Enviar Solicitud de Cotización
                </Button>
              </form>
            </CardContent>
          </Card>
        )}
      </div>
    </section>
  );
}