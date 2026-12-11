import { products } from "../data/products";
import { clampQty, cleanText, cleanName, unmask } from "../lib/security";

const WHATSAPP_NUMBER = unmask("Zl4QCE8VYgVqXxUJRg==");
const isValidWhatsAppNumber = /^\d{10,15}$/.test(WHATSAPP_NUMBER);
const CATALOG = new Map(products.map((p) => [p.id, p]));
const brl = (n) => n.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

export function buildWhatsAppLink(message) {
  if (!isValidWhatsAppNumber) return "#";
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(String(message).slice(0, 1500))}`;
}

export function buildShoeConsultationMessage(productName, size, color) {
  return [
    "Olá! Gostaria de consultar o preço deste tênis:",
    `Modelo: ${cleanText(productName, 100)}`,
    `Numeração: ${cleanText(size, 6)}`,
    `Cor: ${cleanText(color, 30)}`,
    "Pode me informar o valor, por favor?",
  ].join("\n");
}

export function buildCartMessage(cart, customer = {}) {
  const lines = [];
  let total = 0;
  for (const item of Array.isArray(cart) ? cart.slice(0, 50) : []) {
    const product = CATALOG.get(item?.id);
    if (!product) continue;
    const qty = clampQty(item.qty);
    const color = product.colors?.includes(item.color) ? item.color : product.colors?.[0];
    const subtotal = product.price * qty;
    total += subtotal;
    lines.push(`- ${qty}x ${product.name} (Cor: ${cleanText(color, 20)}, Tam: ${cleanText(item.size, 6)}) - ${brl(subtotal)}`);
  }
  return [
    "Olá! Gostaria de fazer um pedido sob encomenda:",
    "",
    "📦 ITENS DO PEDIDO:",
    ...lines,
    "",
    `💰 Total estimado: ${brl(total)}`,
    "",
    "🚚 Postagem: até 4 dias após a confirmação do pedido",
    `👤 Cliente: ${cleanName(customer.name) || "Não informado"}`,
    "",
    "No aguardo para combinarmos o prazo e os detalhes!",
  ].join("\n");
}

export const ATTENDANT_MESSAGE =
  "Olá! Estou navegando pela Samuka Store e gostaria de falar com um atendente.";
