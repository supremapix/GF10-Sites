import React from "react";
import { startSlug } from "../data/starting-guides";

const stories: Record<
  string,
  { asset: string; alt: string; steps: [string, string][] }
> = {
  [startSlug]: {
    asset: "primeiro-site",
    alt: "Em três quadros, uma pessoa tem uma ideia, monta uma página e testa o site pelo celular.",
    steps: [
      [
        "Uma tarefa primeiro",
        "Escreva o que você oferece e escolha o que o visitante deve fazer: orçar, agendar ou comprar.",
      ],
      [
        "Uma primeira versão",
        "Defina o domínio e publique só as páginas que ajudam a entender sua oferta e achar o contato.",
      ],
      [
        "Um teste de verdade",
        "Abra no celular, confirme os botões e divulgue o link nos canais que já funcionam.",
      ],
    ],
  },
  "site-proprio-instagram-whatsapp": {
    asset: "redes-e-whatsapp",
    alt: "Uma publicação no celular leva a uma página de serviço e, depois, a uma conversa.",
    steps: [
      [
        "Instagram mostra",
        "Uma publicação desperta interesse com uma novidade ou exemplo do seu trabalho.",
      ],
      [
        "O site explica",
        "A página organiza o que você entrega, o que está incluído e as dúvidas mais comuns.",
      ],
      [
        "WhatsApp continua",
        "A conversa já começa com o serviço de que a pessoa precisa, sem ela ter que explicar tudo do zero.",
      ],
    ],
  },
  "quanto-custa-criar-um-site": {
    asset: "comparar-orcamentos",
    alt: "Um checklist de entregas, um calendário com moeda e uma pessoa revisando uma proposta.",
    steps: [
      [
        "Compare a entrega",
        "Confira o que entra em cada proposta: páginas, textos, fotos, revisões e integrações.",
      ],
      [
        "Separe os custos",
        "Some o que é da implantação e veja o que volta a ser cobrado: domínio, hospedagem e manutenção.",
      ],
      [
        "Confira quem controla",
        "Antes de fechar, saiba quem fica com os acessos, o conteúdo e a responsabilidade por atualizar.",
      ],
    ],
  },
  "site-para-negocio-local": {
    asset: "atender-regioes",
    alt: "Uma empresa, um mapa de atendimento e uma mensagem de consulta pelo celular.",
    steps: [
      [
        "Mostre como você atende",
        "Diferencie loja física, visita ao cliente, retirada, entrega e serviço remoto.",
      ],
      [
        "Desenhe a cobertura real",
        "Indique onde o atendimento é possível e onde é preciso consultar disponibilidade.",
      ],
      [
        "Facilite a confirmação",
        "Peça só o essencial no primeiro contato, como cidade, bairro e tipo de serviço.",
      ],
    ],
  },
  "agencia-digital-em-curitiba": {
    asset: "agencia-digital-curitiba",
    alt: "Mesa de trabalho com notebook e celular mostrando um site profissional e caderno de planejamento. GF10, agência digital em Curitiba, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Site profissional",
        "Criação por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Divulgação contínua",
        "A partir de R$ 220/mês, com mínimo de 11 bairros ou regiões, mantendo páginas e conteúdo atualizados.",
      ],
      [
        "Conversa com contexto",
        "Cada página leva ao WhatsApp dizendo qual serviço a pessoa procura e onde ela precisa de atendimento.",
      ],
    ],
  },
  "criacao-de-sites-em-sao-jose-dos-pinhais": {
    asset: "criacao-de-sites-sao-jose-dos-pinhais",
    alt: "Pequeno comércio de bairro com celular sobre o balcão mostrando o site da empresa. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por localidade real de atendimento em São José dos Pinhais e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e a cidade no texto da mensagem.",
      ],
    ],
  },
  "site-para-clinicas-em-curitiba": {
    asset: "site-para-clinicas-curitiba",
    alt: "Recepção de clínica com paciente consultando o site da clínica pelo celular. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Especialidade e equipe",
        "Páginas por especialidade, profissionais identificados com registro e caminho claro para agendar.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Agendamento com contexto",
        "Cada página leva ao WhatsApp da clínica dizendo qual atendimento a pessoa procura.",
      ],
    ],
  },
  "criacao-de-sites-em-colombo": {
    asset: "criacao-de-sites-colombo",
    alt: "Dono de pequeno comércio em Colombo mostrando o site da empresa no celular. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Colombo e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e a cidade na mensagem.",
      ],
    ],
  },
  "site-para-advogados-em-curitiba": {
    asset: "site-para-advogados-curitiba",
    alt: "Advogado em escritório em Curitiba consultando o site do escritório no notebook. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Áreas e equipe identificada",
        "Páginas por área de atuação e profissionais com nome e inscrição na OAB, dentro do Provimento 205/2021.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Consulta com contexto",
        "Cada página de área leva ao contato do escritório já dizendo qual assunto a pessoa procura.",
      ],
    ],
  },
  "criacao-de-sites-em-pinhais": {
    asset: "criacao-de-sites-pinhais",
    alt: "Dono de comércio em Pinhais mostrando o site da empresa no celular em frente à loja. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Pinhais e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e a cidade na mensagem.",
      ],
    ],
  },
  "site-para-oficinas-mecanicas-em-curitiba": {
    asset: "site-para-oficinas-mecanicas-curitiba",
    alt: "Mecânico em oficina em Curitiba mostrando o site da oficina no tablet ao cliente ao lado do carro no elevador. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Serviços e marcas claros",
        "Páginas por serviço real e bloco de marcas e modelos atendidos, para o motorista decidir em segundos.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Orçamento com contexto",
        "O WhatsApp já chega com serviço, modelo, ano e sintoma do carro informados pelo visitante.",
      ],
    ],
  },
  "criacao-de-sites-em-araucaria": {
    asset: "criacao-de-sites-araucaria",
    alt: "Dono de loja de suprimentos industriais em Araucária mostrando o site da empresa no celular em frente à loja. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Araucária e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e a cidade na mensagem.",
      ],
    ],
  },
  "site-para-restaurantes-em-curitiba": {
    asset: "site-para-restaurantes-curitiba",
    alt: "Dono de restaurante em Curitiba mostrando o site e o cardápio digital da casa no tablet ao casal de clientes no salão. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Cardápio que o Google lê",
        "Pratos, preços e ocasiões em páginas de texto, não em PDF: a busca por cozinha e bairro encontra a sua casa.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Reserva com contexto",
        "O WhatsApp já chega com data, horário e número de pessoas informados pelo visitante.",
      ],
    ],
  },
  "criacao-de-sites-em-fazenda-rio-grande": {
    asset: "criacao-de-sites-fazenda-rio-grande",
    alt: "Dono de loja em Fazenda Rio Grande mostrando o site da empresa no celular em frente à loja em rua comercial da cidade. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Fazenda Rio Grande e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e o bairro na mensagem.",
      ],
    ],
  },
  "site-para-pet-shops-em-curitiba": {
    asset: "site-para-pet-shops-curitiba",
    alt: "Dono de pet shop em Curitiba atendendo cliente com cachorro no balcão da loja. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Agendamento sem telefone ocupado",
        "O tutor agenda banho e tosa pelo WhatsApp já informando pet, raça, porte, serviço e horário de preferência.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Serviço + bairro",
        "Páginas e artigos por serviço e bairro fazem a loja aparecer quando o tutor pesquisa perto de casa.",
      ],
    ],
  },
  "criacao-de-sites-em-campo-largo": {
    asset: "criacao-de-sites-campo-largo",
    alt: "Comerciante em frente à loja em rua comercial de Campo Largo com o celular na mão, mostrando o site da empresa. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Campo Largo e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e o bairro na mensagem.",
      ],
    ],
  },
  "site-para-saloes-de-beleza-em-curitiba": {
    asset: "site-para-saloes-de-beleza-curitiba",
    alt: "Cabeleireira mostrando o site do salão no celular para a cliente na cadeira, com espelhos, esmaltes e maquiagem ao fundo, em Curitiba. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Agendamento sem telefone ocupado",
        "A cliente agenda pelo WhatsApp já informando serviço, profissional e dia e horário de preferência.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Serviço + bairro",
        "Páginas e artigos por serviço e bairro fazem o salão aparecer quando a cliente pesquisa perto de casa.",
      ],
    ],
  },
  "criacao-de-sites-em-almirante-tamandare": {
    asset: "criacao-de-sites-almirante-tamandare",
    alt: "Comerciante em frente à loja em rua comercial de Almirante Tamandaré com o celular na mão, mostrando o site da empresa. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Almirante Tamandaré e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 2.290,00 em até 12x sem juros no cartão ou R$ 1.680,00 à vista no Pix (R$ 610,00 de desconto), com 60 meses de hospedagem KingHost já pagos e inclusos.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e o bairro na mensagem.",
      ],
    ],
  },
  "site-para-lojas-em-curitiba": {
    asset: "site-para-lojas-curitiba",
    alt: "Lojista mostrando o site da loja no celular para o cliente no balcão, com prateleiras de produtos ao fundo, em Curitiba. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Pedido sem telefone ocupado",
        "O cliente pede pelo WhatsApp já informando produto, tamanho ou modelo e se é entrega ou retirada.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 1.680 com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão.",
      ],
      [
        "Produto + bairro",
        "Páginas e artigos por produto, categoria e bairro fazem a loja aparecer quando o cliente pesquisa perto de casa.",
      ],
    ],
  },
  "criacao-de-sites-em-piraquara": {
    asset: "criacao-de-sites-piraquara",
    alt: "Comerciante em frente à loja em rua comercial de Piraquara com o celular na mão, mostrando o site da empresa. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Piraquara e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 1.680 com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e o bairro na mensagem.",
      ],
    ],
  },
  "site-para-academias-em-curitiba": {
    asset: "site-para-academias-curitiba",
    alt: "Instrutor de academia moderna em Curitiba mostrando o site da academia no tablet para uma aluna, com aparelhos de musculação ao fundo. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Experimental sem recepção travada",
        "O futuro aluno agenda a aula experimental pelo WhatsApp já informando modalidade, dia e horário.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 1.680 com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão.",
      ],
      [
        "Modalidade + bairro",
        "Páginas e artigos por modalidade e bairro fazem a academia aparecer quando o aluno pesquisa perto de casa.",
      ],
    ],
  },
  "criacao-de-sites-em-quatro-barras": {
    asset: "criacao-de-sites-quatro-barras",
    alt: "Comerciante em frente à loja em rua comercial de Quatro Barras com o celular na mão, mostrando o site da empresa. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Quatro Barras e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 1.680 com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e o bairro na mensagem.",
      ],
    ],
  },
  "site-para-imobiliarias-em-curitiba": {
    asset: "site-para-imobiliarias-curitiba",
    alt: "Corretor de imóveis mostrando o site da imobiliária no tablet para um casal dentro de um apartamento em Curitiba, com a cidade ao fundo. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Lead com contexto",
        "O interessado chama no WhatsApp já informando o código do imóvel, se é compra ou locação e o bairro pretendido.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 1.680 com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão.",
      ],
      [
        "Imóvel + bairro",
        "Catálogo e artigos por tipo de imóvel e bairro fazem a imobiliária aparecer quando o cliente pesquisa onde quer morar.",
      ],
    ],
  },
  "criacao-de-sites-em-campina-grande-do-sul": {
    asset: "criacao-de-sites-campina-grande-do-sul",
    alt: "Comerciante em frente à loja em rua comercial de Campina Grande do Sul com o celular na mão, mostrando o site da empresa. GF10, criação de sites, WhatsApp (41) 99272-1004, Curitiba – PR, atendimento remoto.",
    steps: [
      [
        "Sua cidade, sua página",
        "Conteúdo por serviço e por área real de atendimento em Campina Grande do Sul e na Região Metropolitana.",
      ],
      [
        "Investimento claro",
        "Site profissional por R$ 1.680 com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão.",
      ],
      [
        "Pedido pelo WhatsApp",
        "O visitante confirma a cobertura e inicia a conversa já com o serviço e o bairro na mensagem.",
      ],
    ],
  },
};

export default function GuideCartoon({ slug }: { slug: string }) {
  const story = stories[slug];
  if (!story) return null;
  return (
    <figure className="guide-cartoon">
      <figcaption>
        <p className="eyebrow">Resumo visual</p>
        <h2>O caminho em 3 passos</h2>
      </figcaption>
      <img
        src={`/images/gf10-guias/${story.asset}.svg`}
        width="734"
        height="192"
        alt={story.alt}
      />
      <ol aria-label="Resumo ilustrado">
        {story.steps.map(([heading, copy], index) => (
          <li key={heading}>
            <div className="cartoon-caption">
              <span className="cartoon-number" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{heading}</h3>
            </div>
            <p>{copy}</p>
          </li>
        ))}
      </ol>
    </figure>
  );
}
