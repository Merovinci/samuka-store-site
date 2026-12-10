import { ArrowLeft } from "lucide-react";
import { STORE_EMAIL, STORE_CNPJ } from "../config/store";

const UPDATED = "23 de novembro de 2026";

const contact = () =>
  `Fale com a Samuka Store pelo e-mail ${STORE_EMAIL} ou pelo WhatsApp do site.${STORE_CNPJ ? ` CNPJ: ${STORE_CNPJ}.` : ""}`;

const DOCS = {
  privacidade: {
    label: "Privacidade",
    title: "Política de Privacidade",
    sections: [
      ["Quem somos", ["A Samuka Store é uma loja online que apresenta roupas, tênis e acessórios e recebe pedidos pelo WhatsApp. Somos a controladora dos dados tratados neste site, nos termos da Lei Geral de Proteção de Dados (LGPD, Lei nº 13.709/2018).", contact()]],
      ["Quais dados tratamos", ["O site não tem cadastro nem conta. Tratamos apenas:", ["O nome que você digita no carrinho e a lista do pedido (produtos, cor, tamanho, quantidade e total estimado). Eles só aparecem na mensagem de WhatsApp que você mesmo envia.", "As informações que você nos passar na conversa pelo WhatsApp, como número de telefone, nome do perfil, endereço de entrega e o que for combinado no atendimento.", "Seus favoritos e a escolha do aviso de cookies, guardados no seu próprio navegador. Eles não são enviados para nós.", "Dados técnicos de acesso (como IP, data e hora e navegador), registrados pela hospedagem do site por segurança."], "Não coletamos dados sensíveis. No momento, não usamos ferramentas de análise nem de publicidade que rastreiem você."]],
      ["Para que usamos e em qual base legal", [["Atender seu pedido e responder suas dúvidas: execução de contrato e procedimentos preliminares (art. 7º, V).", "Manter o site seguro e prevenir fraudes: legítimo interesse (art. 7º, IX).", "Cumprir obrigações fiscais e de defesa do consumidor: obrigação legal (art. 7º, II).", "Enviar novidades ou promoções, se você pedir: consentimento (art. 7º, I), que pode ser retirado quando quiser."]]],
      ["Com quem compartilhamos", ["Não vendemos seus dados. Eles podem passar por:", ["WhatsApp (Meta), que transmite as mensagens que você inicia e segue a política própria dele.", "Provedores de hospedagem e infraestrutura do site.", "Transportadoras, Correios e meios de pagamento, apenas o necessário para entregar e receber seu pedido.", "Autoridades, quando a lei exigir."]]],
      ["Transferência internacional", ["O WhatsApp e alguns provedores de infraestrutura podem processar dados fora do Brasil. Nesses casos, contamos com as salvaguardas exigidas pelo art. 33 da LGPD."]],
      ["Por quanto tempo guardamos", ["Mantemos os dados do atendimento pelo tempo necessário para concluir o pedido e cumprir prazos legais, como os fiscais e os de garantia. Depois disso, eliminamos ou anonimizamos. Favoritos ficam no seu navegador até você limpá-los."]],
      ["Seus direitos", ["Você pode pedir, a qualquer momento (art. 18 da LGPD):", ["confirmação de que tratamos seus dados e acesso a eles;", "correção de dados incompletos ou desatualizados;", "anonimização, bloqueio ou eliminação de dados desnecessários;", "portabilidade, informação sobre compartilhamentos e revogação de consentimento;", "oposição a um tratamento feito sem seu consentimento, quando houver descumprimento da lei."], `Para exercer seus direitos, ${contact()} Respondemos em até 15 dias. O Encarregado de dados atende pelo mesmo canal.`]],
      ["Segurança", ["Usamos conexão segura (HTTPS), política de segurança de conteúdo, validação do que você digita e o mínimo possível de dados. Nenhum sistema é 100% seguro. Se houver incidente que traga risco relevante, avisaremos você e a ANPD, conforme o art. 48 da LGPD."]],
      ["Crianças e adolescentes", ["O site é voltado a maiores de 18 anos. Menores só devem comprar com a participação de um responsável (art. 14 da LGPD)."]],
      ["Links externos", ["Instagram e WhatsApp têm políticas próprias. Ao abrir esses links, você sai do nosso site."]],
      ["Mudanças e reclamações", ["Podemos atualizar esta política e sempre mostraremos a data no topo. Se achar que seus dados foram tratados de forma inadequada, procure primeiro a gente e, se preferir, a ANPD (gov.br/anpd)."]],
    ],
  },
  termos: {
    label: "Termos",
    title: "Termos e Condições",
    sections: [
      ["Aceitação", ["Ao usar o site da Samuka Store, você concorda com estes termos. Se não concordar, não use o site. Leia também a Política de Privacidade e a Política de Cookies."]],
      ["Como o site funciona", ["O site é uma vitrine. Você escolhe os produtos, monta o carrinho e envia o pedido pelo WhatsApp. Não há pagamento nem cadastro no site."]],
      ["Produtos, preços e disponibilidade", ["As fotos são ilustrativas e as cores podem variar conforme a tela. Os preços estão em reais e o total mostrado no carrinho é uma estimativa. Preço, estoque e condições são confirmados por nós no WhatsApp antes do pedido ser fechado. Se houver erro evidente de preço ou de estoque, corrigimos antes de confirmar."]],
      ["Pedido e pagamento", ["O pedido só vale depois da nossa confirmação no WhatsApp. As formas de pagamento são combinadas no atendimento. Pagamentos no PIX podem ter desconto e pagamentos no cartão podem ter parcelamento sujeito às taxas da operadora, conforme informado na hora."]],
      ["Postagem e entrega", ["Após confirmar o pedido, o mesmo deverá ser postado em até 4 dias. O frete e a forma de envio são combinados diretamente com o vendedor. O prazo de entrega depende da transportadora ou dos Correios. Informe um endereço correto e completo para evitar atrasos."]],
      ["Trocas, devoluções e arrependimento", ["Como a compra é feita à distância, você pode desistir em até 7 dias corridos após o recebimento (art. 49 do Código de Defesa do Consumidor). Nesse caso devolvemos os valores pagos, inclusive o frete. Para vício ou defeito aparente em produto não durável, o prazo para reclamar é de 30 dias contados da entrega (art. 26 do CDC). Para trocar ou devolver, fale com a gente pelo WhatsApp, com a peça sem uso e, se possível, na embalagem original."]],
      ["Uso adequado", ["Você se compromete a usar o site de forma lícita. Não é permitido tentar burlar a segurança, copiar o conteúdo de forma automatizada ou usar o site para fraude."]],
      ["Propriedade intelectual", ["Textos, imagens e identidade visual da Samuka Store só podem ser usados com autorização. As marcas de terceiros exibidas pertencem aos seus titulares e aparecem apenas para identificar produtos e marcas."]],
      ["Limitação de responsabilidade", ["Trabalhamos para manter o site no ar, mas ele pode ficar indisponível por manutenção ou falhas de terceiros. Não nos responsabilizamos por serviços externos, como o WhatsApp, nem por danos que decorram de uso indevido do site. Nada aqui afasta direitos que o CDC garante a você."]],
      ["Privacidade e cookies", ["O tratamento de dados está descrito na Política de Privacidade e o uso de armazenamento no navegador, na Política de Cookies."]],
      ["Mudanças, lei aplicável e contato", ["Podemos alterar estes termos e a nova versão vale a partir da publicação. Aplica-se a lei brasileira, e o foro é o do domicílio do consumidor. Dúvidas? " + contact()]],
    ],
  },
  cookies: {
    label: "Cookies",
    title: "Política de Cookies",
    sections: [
      ["O que são", ["Cookies e tecnologias parecidas, como o armazenamento local do navegador, guardam pequenas informações no seu aparelho."]],
      ["O que usamos hoje", ["O site não define cookies de publicidade, de análise nem de rastreamento. Usamos somente o armazenamento local do navegador para duas coisas:", ["samuka_favorites: guarda os produtos que você favoritou, para que continuem salvos na próxima visita.", "samuka_cookie_notice: lembra que você já viu o aviso de cookies."], "Esses itens são necessários para o funcionamento que você pediu e ficam só no seu aparelho."]],
      ["Base legal", ["Por serem estritamente necessários e solicitados por você, esses itens não dependem de consentimento (LGPD, art. 7º, V e IX). Mesmo assim, mostramos um aviso para você saber o que acontece."]],
      ["Terceiros", ["Não carregamos scripts de terceiros. Ao abrir links como WhatsApp e Instagram, você vai para sites que podem usar cookies próprios, regidos pelas políticas deles."]],
      ["Como controlar", ["Você pode apagar os dados do site nas configurações do navegador, em privacidade ou dados de sites. Ao fazer isso, seus favoritos serão removidos e o aviso volta a aparecer."]],
      ["Mudanças", ["Se um dia passarmos a usar ferramentas de análise ou publicidade, pediremos seu consentimento antes e atualizaremos esta política."]],
    ],
  },
};

const ORDER = ["privacidade", "termos", "cookies"];

function Block({ item }) {
  if (Array.isArray(item)) {
    return (
      <ul className="list-disc pl-5 mb-3 space-y-1.5">
        {item.map((li) => (
          <li key={li}>{li}</li>
        ))}
      </ul>
    );
  }
  return <p className="mb-3">{item}</p>;
}

export default function LegalPage({ docId, onSelect, onBack }) {
  const doc = DOCS[docId];
  if (!doc) return null;

  return (
    <section className="max-w-3xl mx-auto px-4 md:px-8 py-8">
      <button onClick={onBack} className="glass-chip inline-flex items-center gap-2 px-5 h-11 rounded-full text-sm mb-6">
        <ArrowLeft size={16} /> Voltar à loja
      </button>

      <nav aria-label="Documentos legais" className="flex flex-wrap gap-2 mb-8">
        {ORDER.map((id) => (
          <button
            key={id}
            onClick={() => onSelect(id)}
            aria-current={id === docId ? "page" : undefined}
            className={`${id === docId ? "btn-glass" : "glass-chip"} px-5 h-10 rounded-full text-sm`}
          >
            {DOCS[id].label}
          </button>
        ))}
      </nav>

      <article className="text-sm md:text-[15px] text-zinc-300 leading-relaxed">
        <h2 className="font-serif text-3xl text-white mb-1">{doc.title}</h2>
        <p className="text-xs text-zinc-400 mb-8">Última atualização: {UPDATED}</p>
        {doc.sections.map(([heading, items], i) => (
          <div key={heading} className="mb-7">
            <h3 className="text-white font-semibold text-base mb-2">
              {i + 1}. {heading}
            </h3>
            {items.map((item, k) => (
              <Block key={k} item={item} />
            ))}
          </div>
        ))}
      </article>
    </section>
  );
}
