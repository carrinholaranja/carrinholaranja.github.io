// Funil pós-compra da Kiwify (upsell e downsell de 1 clique).
// Para ligar: cole em "link" o código do link de checkout de cada oferta na Kiwify
// (Produto → Links: em https://pay.kiwify.com.br/AbC12x3, o código é AbC12x3).
// "aceitar" e "recusar" dizem para qual página ir depois; null = encerra o funil (a Kiwify leva o
// comprador para criar a senha e acessar a área de membros).
// 9/12/2026: Clube fora do funil até a 1ª lista de campeões (voltar: vip/instalacao → "clube").
// VIP e Instalação fora até o WhatsApp do suporte estar nas aulas (voltar: pro/perfil → "vip").
window.FUNIL = {
  pro:        { link: "4kbo8ly", aceitar: null,    recusar: "perfil" },     // upsell 1 · Licença Pro · R$ 67
  perfil:     { link: "tbzoEfV", aceitar: null,    recusar: null },        // downsell 1 · +1 perfil · R$ 37
  vip:        { link: "36ve1ZB", aceitar: null,    recusar: "instalacao" }, // upsell 2 · Suporte VIP 30 dias · R$ 97
  instalacao: { link: "ofHiue4", aceitar: null,    recusar: null },      // downsell 2 · Instalação assistida 7 dias · R$ 47
  clube:      { link: "0OpXndq", aceitar: null,    recusar: null },         // upsell 3 · Clube dos Campeões · R$ 19,90/mês
};
