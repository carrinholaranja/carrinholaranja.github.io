// Funil pós-compra da Kiwify (upsell e downsell de 1 clique).
// Para ligar: cole em "link" o código do link de checkout de cada oferta na Kiwify
// (Produto → Links: em https://pay.kiwify.com.br/AbC12x3, o código é AbC12x3).
// "aceitar" e "recusar" dizem para qual página ir depois; null = encerra o funil (a Kiwify leva o
// comprador para criar a senha e acessar a área de membros).
window.FUNIL = {
  pro:        { link: "4kbo8ly", aceitar: "vip",   recusar: "perfil" },     // upsell 1 · Licença Pro · R$ 67
  perfil:     { link: "tbzoEfV", aceitar: "vip",   recusar: "vip" },        // downsell 1 · +1 perfil · R$ 37
  vip:        { link: "36ve1ZB", aceitar: "clube", recusar: "instalacao" }, // upsell 2 · Suporte VIP 30 dias · R$ 97
  instalacao: { link: "ofHiue4", aceitar: "clube", recusar: "clube" },      // downsell 2 · Instalação assistida 7 dias · R$ 47
  clube:      { link: "0OpXndq", aceitar: null,    recusar: null },         // upsell 3 · Clube dos Campeões · R$ 19,90/mês
};
