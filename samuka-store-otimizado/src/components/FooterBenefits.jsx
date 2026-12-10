import Reveal from "./Reveal";
import { Crown, Gem, ShieldCheck, Truck } from "lucide-react";

const BENEFITS = [
  {
    icon: Crown,
    title: "Qualidade Premium",
    text: "Peças selecionadas com materiais de alta qualidade e acabamento impecável.",
  },
  {
    icon: Gem,
    title: "Estilo Único",
    text: "Design exclusivo para quem valoriza atitude e autenticidade.",
  },
  {
    icon: ShieldCheck,
    title: "Compra Segura",
    text: "Ambiente 100% seguro e diversas formas de pagamento.",
  },
  {
    icon: Truck,
    title: "Entrega Rápida",
    text: "Receba seu pedido com agilidade.",
  },
];

export default function FooterBenefits() {
  return (
    <Reveal className="grid grid-cols-2 sm:grid-cols-4 gap-6 px-4 md:px-8 py-10 md:py-14 border-t border-zinc-800 mt-4">
      {BENEFITS.map(({ icon: Icon, title, text }) => (
        <div key={title} className="group flex flex-col gap-3 cursor-default">
          <span className="benefit-icon w-fit">
            <Icon size={34} className="text-gold" strokeWidth={1.5} />
          </span>
          <p className="text-base md:text-lg font-semibold text-white">{title}</p>
          <p className="text-sm md:text-[15px] text-zinc-300 leading-relaxed">{text}</p>
        </div>
      ))}
    </Reveal>
  );
}
