import React from "react";
import territory from "../data/cwb-coverage.json";

type Place = { name: string; slug: string; ibge?: string; source?: string; geoSource?: string; official?: boolean };
type City = { name: string; slug: string; source: string | null; places: Place[] };
const cities: City[] = territory;

export const cwbBase = "/empresas/cwb-comunicacao-visual";
export const cwbOfficial = "https://www.cwbcomunicacaovisual.com.br";
export const cwbPhone = "5541995304757";
export const cwbDisplay = "(41) 99530-4757";
export const cwbPhoto = cwbOfficial + "/assets/images/frota-entregas-plotagem.jpg";
export const cwbPrintPhoto = "https://cwbgrafica.servicosnobairro.com.br/images/servicos/impressos.jpg";
export const cwbOg = cwbOfficial + "/assets/images/og-cwb-social.png";
const amep = "https://www.amep.pr.gov.br/FAQ/Municipios-da-Regiao-Metropolitana-de-Curitiba";
const ibge = "https://www.ibge.gov.br/geociencias/organizacao-do-territorio/malhas-territoriais/26565-malhas-de-setores-censitarios.html";
const video = "https://www.youtube.com/watch?v=qIBatkqQIAI";

type Detail = { title: string; text: string };
const guides: Record<string, Detail> = {
  "curitiba": {title:"Da fachada ao material de balcão",text:"Se a campanha usa vitrine, material impresso e carro de atendimento, envie uma referência de cor para os três itens e diga qual precisa ficar pronto primeiro. A equipe da CWB orienta formato e acabamento de cada peça."},
  "curitiba/tatuquara": {title:"Confira o material na sede do Tatuquara",text:"Se estiver perto da sede, confirme antes de ir se é possível levar o arquivo, ver uma amostra do material ou retirar o pedido. Para plotagem, envie fotos de cada lateral e diga se o veículo tem adesivo antigo."},
  "curitiba/cidade-industrial-de-curitiba": {title:"Organize a identificação da frota sem parar todos os veículos",text:"Monte uma lista por modelo, ano e número de unidades. Indique quais carros precisam continuar em circulação, se a arte muda por unidade e quando cada veículo pode ficar disponível para aplicação."},
  "pinhais": {title:"Padronize placas e adesivos para mais de um endereço",text:"Separe a quantidade por endereço e por ambiente. Para placas externas, mande fotos e medidas do suporte; para sinalização interna, indique a distância de leitura e se a peça precisa ser removível."},
  "sao-jose-dos-pinhais": {title:"O que enviar para cotar plotagem de utilitários",text:"Fotografe os dois lados e a traseira, incluindo janelas, maçanetas e itens já adesivados. Indique os modelos da frota, os horários em que ficam disponíveis e confirme com a CWB o local de aplicação."},
  "araucaria": {title:"Separe sinalização externa e interna no pedido",text:"Para quem precisa identificar acesso de veículos, balcão e setores, vale separar o pedido por finalidade. Envie os textos, as setas e a exposição a sol e chuva de cada peça para a equipe indicar o acabamento."},
};
const cityPath = (c: City) => cwbBase + "/" + c.slug;
const placePath = (c: City, p: Place) => cityPath(c) + "/" + p.slug;
const placeLabel = (c: City, p?: Place) => p ? p.name + ", " + c.name : c.name;
export const cwbPages = [{
  path:cwbBase, kind:"cwb", key:"",
  title:"CWB Comunicação Visual em Curitiba e região | GF10",
  description:"Perfil da CWB na GF10: fachadas, plotagem de veículos, adesivos e impressos. Sede no Tatuquara, regiões atendidas e contato direto com a CWB.",
}, ...cities.flatMap(c => [{
  path:cityPath(c), kind:"cwb", key:c.slug, noindex:!guides[c.slug],
  title:"Comunicação visual para " + c.name + " | CWB na GF10",
  description:"Consulte a CWB sobre fachadas, plotagem e impressos para " + c.name + ". Veja as referências por bairro e fale diretamente com a equipe no Tatuquara.",
}, ...c.places.map(p => ({
  path:placePath(c,p), kind:"cwb", key:c.slug + "/" + p.slug, noindex:!guides[c.slug + "/" + p.slug],
  title:"Comunicação visual para " + placeLabel(c,p) + " | CWB na GF10",
  description:"Veja como consultar plotagens, fachadas, adesivos e impressos da CWB para " + placeLabel(c,p) + ". Atendimento e orçamento direto com a CWB.",
}))])];

export function cwbWhatsapp(key = "") {
  const [city, area] = key.split("/");
  const c = cities.find(x => x.slug === city);
  const p = c?.places.find(x => x.slug === area);
  const context = c ? " para " + placeLabel(c,p) : "";
  return "https://wa.me/" + cwbPhone + "?text=" + encodeURIComponent(
    "Olá! Vi o perfil da CWB Comunicação Visual na GF10 e gostaria de consultar um orçamento" + context + "."
  );
}
const services = [
  ["fachadas-e-placas", "Fachadas, placas e sinalização", "Fachadas em ACM, letras caixa, totens e placas. Para cotar, mande largura, altura, fotos e condições de acesso ao ponto."],
  ["plotagem-de-veiculos", "Plotagem de veículos e frotas", "Identificação de carros, vans e outros veículos com adesivos. Informe modelo, área da aplicação, fotos e quantidade de unidades."],
  ["adesivos-e-vitrines", "Adesivos, vitrines e envelopamento", "Aplicações de vinil em vitrines e superfícies compatíveis. Informe o tipo de superfície, as medidas e o uso pretendido."],
  ["impressao-digital", "Gráfica, impressos e banners", "Cartões de visita, panfletos, cardápios, etiquetas, adesivos, lonas e banners. Envie tiragem, tamanho, acabamento e prazo desejado."],
];

export default function CwbPartner({ pageKey }: { pageKey: string }) {
  const [city, area] = pageKey.split("/");
  const c = cities.find(x => x.slug === city);
  const p = c?.places.find(x => x.slug === area);
  const label = c ? placeLabel(c,p) : "Curitiba e Região Metropolitana";
  const other = c?.places.filter(x => x.slug !== p?.slug) ?? [];
  const source = p ? p.source : c?.source;
  const guide = guides[pageKey];
  return <>
    <section className="wrap section">
      <p className="eyebrow">Empresas divulgadas pela GF10 / {label}</p>
      <h1>{c ? "Comunicação visual para " + label : "CWB Comunicação Visual em Curitiba e região"}</h1>
      <p className="lead">Fachadas, plotagem de veículos, adesivos e impressos com a CWB Comunicação Visual. A GF10 divulga esta ficha; a CWB é a responsável por orçamento, produção e eventual instalação.</p>
      <p>Unidade da CWB: Rua Augusto Heyn, 135, Tatuquara, Curitiba–PR, CEP 81470-265. Consulte atendimento no endereço do projeto. Não há indicação de filial nesta página.</p>
      <a className="button primary" href={cwbWhatsapp(pageKey)}>Pedir orçamento à CWB pelo WhatsApp</a>
      {c && <p><a href={cwbBase}>Ver ficha completa, fotos e vídeo da CWB →</a></p>}
    </section>
    {!c && <section className="wrap section" aria-labelledby="cwb-projetos">
      <h2 id="cwb-projetos">Plotagem e impressos no portfólio da CWB</h2>
      <div className="coverage-grid">
        <figure className="service-poster"><img width="900" height="1600" loading="lazy" src={cwbPhoto} alt="Caminhão de entregas plotado no portfólio da CWB" style={{maxHeight:360,objectFit:"contain"}}/><figcaption>Identificação visual de veículo de entrega.</figcaption></figure>
        <figure className="service-poster"><img width="1920" height="1080" loading="lazy" src={cwbPrintPhoto} alt="Cartões e impressos apresentados pela CWB Gráfica" style={{maxHeight:360,objectFit:"contain"}}/><figcaption>Materiais impressos no portfólio da gráfica.</figcaption></figure>
      </div>
      <p><a href={video}>Assistir à apresentação da CWB no YouTube →</a></p>
    </section>}
    <section className="wrap section" aria-labelledby="cwb-servicos">
      <h2 id="cwb-servicos">{c ? "O que informar para cotar em " + label : "Serviços de comunicação visual e gráfica"}</h2>
      {guide && <div className="note"><h3>{guide.title}</h3><p>{guide.text}</p></div>}
      <ul>{services.map(([id,title,text]) => <li key={id}><h3><a href={cwbOfficial + "/servicos/" + id + ".html"}>{title}</a></h3><p>{text}</p></li>)}</ul>
    </section>
    <section className="wrap section" aria-labelledby="cwb-cobertura">
      <h2 id="cwb-cobertura">{p ? "Referência local: " + label : c ? "Bairros e localidades de " + c.name : "Explore os municípios da Região Metropolitana de Curitiba"}</h2>
      {!c ? <><p>O diretório segue os 29 municípios da <a href={amep}>lista da AMEP</a>. A presença no diretório não comprova unidade nem disponibilidade de cada serviço.</p><ul className="map-list">{cities.map(x => <li key={x.slug}><a href={cityPath(x)}>{x.name}</a></li>)}</ul></> : <>
        <p>{source ? "A CWB possui uma página de referência para este recorte. Confirme escopo, entrega e instalação com a equipe." : "Esta é uma referência territorial para facilitar a consulta à CWB. Confirme a disponibilidade pelo CEP antes de planejar entrega ou instalação."}</p>
        {source && <p><a href={source}>Consultar esta região no site da CWB →</a></p>}
        {p?.ibge && <p>Código do bairro: <a href={ibge}>{p.ibge} na malha do IBGE (Censo 2022)</a>.</p>}
        {p?.geoSource && <p><a href={p.geoSource}>{p.official ? "Consultar a fonte do bairro" : "Consultar a referência territorial"}</a>. O nome no diretório não indica filial nem garante atendimento.</p>}
        {p && !p.ibge && !p.geoSource && <p>Localidade apresentada pela CWB; a classificação administrativa pode variar conforme o município.</p>}
        {p && <p><a href={cityPath(c)}>Ver o diretório de {c.name} →</a></p>}
        {!p && (other.length > 0 ? <><p>O diretório reúne bairros oficiais e outras localidades documentadas. A classificação e a fonte aparecem em cada ficha; o levantamento não é um cadastro oficial de todos os nomes locais.</p><ul className="map-list">{other.map(x => <li key={x.slug}><a href={placePath(c,x)}>{x.name}</a></li>)}</ul></> : <p>A lista de bairros deste município ainda não foi verificada.</p>)}
      </>}
    </section>
    <section className="wrap section" aria-labelledby="cwb-orcamento">
      <h2 id="cwb-orcamento">Como pedir orçamento à CWB</h2>
      <ol><li>Envie o CEP, as medidas e fotos do veículo, fachada ou vitrine.</li><li>Informe a quantidade, prazo desejado e se já tem o arquivo ou a marca.</li><li>Confirme materiais, retirada, entrega ou aplicação diretamente com a equipe.</li></ol>
      {!c && <aside className="note" aria-labelledby="cwb-prova-impressos">
        <h3 id="cwb-prova-impressos">Vai pedir cartões ou panfletos frente e verso?</h3>
        <p>Envie um PDF com as páginas na ordem certa, diga se a peça será lida na vertical ou na horizontal e confirme o tamanho final depois do corte. Se houver dobra, marque qual face deve ficar do lado de fora.</p>
        <p>Antes de aprovar, confira na prova o telefone, a ordem das faces e se o QR code abre o endereço correto. Consulte a CWB sobre sangria e margem de segurança em vez de presumir uma medida padrão.</p>
      </aside>}
      <p>WhatsApp {cwbDisplay} · contato@cwbcomunicacaovisual.com.br</p>
      <p><a href={cwbWhatsapp(pageKey)}>Falar com a CWB →</a> · <a href={cwbOfficial + "/quem-somos.html"}>Conhecer a empresa no site oficial →</a></p>
    </section>
  </>;
}
