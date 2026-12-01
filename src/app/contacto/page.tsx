import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export const metadata = {
    title: "Contacto | Stylernow",
    description: "Datos de contacto y de la empresa responsable de Stylernow.",
};

export default function ContactPage() {
    return (
        <main className="min-h-screen bg-background py-20 px-6">
            <div className="max-w-4xl mx-auto space-y-12">
                <Link href="/" className="inline-flex items-center text-primary-accent hover:text-main-text transition-colors font-bold mb-8">
                    <ChevronLeft size={20} /> Volver al Inicio
                </Link>

                <div className="space-y-6">
                    <h1 className="text-4xl md:text-5xl font-black text-main-text">Contacto</h1>
                    <p className="text-secondary-text">Stylernow es un producto de Tawilstack S.A.S.</p>
                </div>

                <div className="grid md:grid-cols-2 gap-10 text-secondary-text leading-relaxed font-medium">
                    <section className="space-y-3">
                        <h2 className="text-2xl font-bold text-main-text">Empresa responsable</h2>
                        <p><span className="text-main-text font-bold">Razón social:</span> Tawilstack S.A.S</p>
                        <p><span className="text-main-text font-bold">NIT:</span> 902127652</p>
                        <p><span className="text-main-text font-bold">Dirección:</span> CL 15B # 20-79, Candelaria, Valle del Cauca, Colombia</p>
                    </section>

                    <section className="space-y-3">
                        <h2 className="text-2xl font-bold text-main-text">Canales de contacto</h2>
                        <p><span className="text-main-text font-bold">Correo:</span> <a href="mailto:equipo@stylernow.com" className="text-primary-accent hover:underline">equipo@stylernow.com</a></p>
                        <p><span className="text-main-text font-bold">Teléfono:</span> <a href="tel:+573007296067" className="text-primary-accent hover:underline">+57 300 729 6067</a></p>
                        <p><span className="text-main-text font-bold">Sitio web:</span> www.stylernow.com</p>
                    </section>
                </div>

                <div className="space-y-3 text-secondary-text leading-relaxed font-medium">
                    <h2 className="text-2xl font-bold text-main-text">Información legal</h2>
                    <p>
                        Consulte nuestros <Link href="/terminos" className="text-primary-accent hover:underline">Términos y Condiciones</Link> y
                        nuestra <Link href="/privacidad" className="text-primary-accent hover:underline">Política de Privacidad</Link>.
                    </p>
                </div>
            </div>
        </main>
    );
}
