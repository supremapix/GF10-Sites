import type { Editorial } from "./editorial";

export const startSlug = "ainda-da-tempo-de-criar-um-site";
export const startGuidePath = `/guias/${startSlug}`;

export const startingGuides: Editorial[] = [
  {
    slug: startSlug,
    title: "Ainda dá tempo de criar um site para sua empresa?",
    description:
      "Veja por que ainda vale ter um site próprio e como publicar a primeira versão: objetivo, domínio, páginas, testes e divulgação.",
    intro:
      "Sim. Não é preciso esperar a marca estar perfeita nem abandonar o que já funciona nas redes sociais. Se hoje você responde as mesmas perguntas pelo WhatsApp ou só apresenta seu serviço a quem já conhece seu perfil, um site próprio pode tornar essas informações fáceis de encontrar, consultar e compartilhar. Comece com o suficiente para ajudar alguém a decidir se vale conversar com você.",
    related: "sites-e-landing-pages",
    sections: [
      {
        title: "1. Escolha uma tarefa que o site precisa resolver",
        text: "Defina uma ação principal: pedir orçamento, agendar, conhecer o catálogo ou comprar. Escreva em duas linhas o que você entrega, para quem e onde. Exemplo: uma assistência que trabalha por visita pode pedir bairro, equipamento e sintoma antes de confirmar se atende. Isso ajuda mais do que simplesmente escrever «fale conosco».",
      },
      {
        title: "2. Garanta acesso ao seu endereço",
        text: "Escolha um domínio fácil de falar e registre-o sob controle da empresa. Se já usa e-mail nesse domínio, anote o provedor atual e combine com quem publica o site como manter o e-mail sem interrupção. Defina quem tem acesso à hospedagem, quem renova e onde ficam as cópias dos arquivos.",
      },
      {
        title: "3. Monte só as páginas necessárias",
        text: "Comece com uma apresentação, o serviço prioritário e um caminho claro de contato. Use fotos próprias ou autorizadas e responda perguntas que você realmente recebe. Se for vender com pagamento direto, acrescente catálogo e condições de entrega antes de abrir o checkout. Para medir interesse, deixe claro se o botão leva a um pedido, uma conversa ou uma compra.",
      },
      {
        title: "4. Publique e teste como um cliente",
        text: "Abra o site no celular sem estar conectado ao painel. Veja se o texto explica a oferta, se os botões levam ao destino certo e se a confirmação do formulário aparece. Verifique se o endereço abre com HTTPS, se as páginas importantes estão navegáveis e se existe um sitemap quando o site tiver várias páginas. Um teste interno de envio precisa ser combinado com quem responde.",
      },
      {
        title: "5. Dê o link a quem já procura pelo seu negócio",
        text: "Coloque o endereço no perfil social, na assinatura e nos canais que você já usa, como o Perfil da Empresa no Google, se elegível. Depois do lançamento, compare visitas com contatos realmente recebidos, anote a pergunta mais repetida e melhore a página correspondente. Uma página publicada pode ser descoberta, mas não há garantia de prazo de indexação ou posição.",
      },
    ],
    question: "Preciso ter blog ou loja virtual logo na primeira versão?",
    answer:
      "Não. Priorize a ação que o cliente precisa realizar. Um site simples bem explicado pode bastar para apresentar serviços e receber orçamentos. Publique artigos quando houver perguntas úteis a responder; adote checkout quando sua operação estiver pronta para vender e entregar.",
  },
  {
    slug: "site-proprio-instagram-whatsapp",
    title: "Já vendo no Instagram e WhatsApp: ainda preciso de site?",
    description:
      "Entenda como combinar redes sociais, site próprio e WhatsApp sem refazer seu atendimento nem duplicar conteúdo.",
    intro:
      "Se o Instagram apresenta seu trabalho e o WhatsApp fecha a conversa, um site pode cuidar do que fica no meio: explicar a oferta, organizar exemplos e responder perguntas antes da mensagem. Nem todo negócio precisa de checkout, e o site não precisa substituir nenhum dos seus canais.",
    related: "sites-e-landing-pages",
    sections: [
      {
        title: "Separe o papel de cada canal",
        text: "Use o Instagram para mostrar novidade e processo; o site para organizar serviços, portfólio e condições que mudam pouco; e o WhatsApp para responder situações individuais. Um caso publicado nas redes pode virar um exemplo no site, com explicação mais completa e autorização para uso das imagens.",
      },
      {
        title: "Dê contexto à mensagem que chega",
        text: "Um botão em cada página pode identificar o serviço que despertou interesse. Ofereça um roteiro curto: o que a pessoa precisa, região e prazo aproximado. Evite coletar documentos no primeiro contato se essas informações não forem necessárias.",
      },
      {
        title: "Decida o que não deve ir para o site",
        text: "Preços que mudam diariamente ou disponibilidade que só você confirma não precisam virar uma tabela estática. Explique como o orçamento é elaborado ou indique a data da atualização. Evite expor dados de clientes e não reutilize depoimentos sem autorização.",
      },
    ],
    question: "Vale criar o site se quase todos me procuram por indicação?",
    answer:
      "Pode valer quando indicações precisam de um link fácil de repassar, ou quando o interessado quer confirmar serviços e atendimento antes de falar com você. Se essas necessidades já estão bem resolvidas, comece sem complexidade desnecessária.",
  },
  {
    slug: "quanto-custa-criar-um-site",
    title: "Quanto custa criar um site? Como comparar orçamentos",
    description:
      "Compare propostas de site pelo que será entregue: páginas, conteúdo, integrações, custos recorrentes e propriedade dos acessos.",
    intro:
      "O preço depende do que precisa existir e funcionar depois da entrega. Um catálogo com pedido pelo WhatsApp e uma loja com pagamento, frete e gestão de pedidos não são comparáveis só pelo número de páginas. Peça a cada fornecedor que detalhe as mesmas entregas.",
    related: "sites-e-landing-pages",
    sections: [
      {
        title: "Peça itens comparáveis",
        text: "Liste número de páginas, fornecimento de textos e fotos, adaptação a celular, formulários, integrações, revisões e critérios de aceite. Pergunte quais páginas ficam editáveis por você e quais ajustes exigem suporte.",
      },
      {
        title: "Separe implantação de manutenção",
        text: "Domínio, hospedagem, plugins, ferramentas de terceiros e suporte podem ter cobrança recorrente. Peça valores, frequência, o que está incluído e o que acontece se optar por não renovar. Compare também o custo de manter o site atualizado, não só o de lançá-lo.",
      },
      {
        title: "Verifique acessos, propriedade e migração",
        text: "Confirme quem controla o domínio, quem pode publicar e se há entrega ou exportação de conteúdo. Se já tem site, liste o que precisa ser preservado: e-mail, páginas procuradas, arquivos e contatos. Mudanças de endereço devem prever redirecionamentos e testes.",
      },
    ],
    question: "Dá para comparar propostas só pela mensalidade?",
    answer:
      "Não. Confira implantação, período contratado, reajustes, serviços incluídos e condições de saída. Uma proposta simples deve dizer de forma clara o que será entregue e quem será responsável pela continuidade.",
  },
  {
    slug: "site-para-negocio-local",
    title: "Site para negócio local: como explicar onde você atende",
    description:
      "Organize o site conforme seu atendimento real: loja, visita técnica, entrega ou serviço remoto. Veja quando vale criar uma página por região.",
    intro:
      "Quem pesquisa um serviço em determinada cidade quer confirmar se você pode atender, como funciona e qual é o próximo passo. Não precisa inventar unidade ou publicar centenas de páginas para responder. Comece pela cobertura que sua operação de fato sustenta.",
    related: "seo-tecnico",
    sections: [
      {
        title: "Diferencie endereço de área de serviço",
        text: "Se atende em loja, informe o endereço real e condições de visita. Se visita o cliente, explique como confirmar bairros, deslocamento e agenda. Se o trabalho é remoto, deixe isso explícito. Referências territoriais não comprovam presença física.",
      },
      {
        title: "Crie páginas locais quando houver algo útil e próprio",
        text: "Uma página dedicada pode valer quando as regras de entrega mudam, quando existe material autorizado sobre um trabalho ali ou quando a operação local merece orientações diferentes. Se só mudaria o nome da cidade, prefira uma página clara com toda a cobertura.",
      },
      {
        title: "Dê ao cliente uma forma de confirmar",
        text: "Informe que dados bastam para verificar cobertura: cidade, bairro e tipo de serviço, por exemplo. Não prometa deslocamento, prazo ou preço sem validar a disponibilidade. Mantenha informações de horário e contato coerentes com os outros canais.",
      },
    ],
    question: "Devo criar uma página para cada bairro que atendo?",
    answer:
      "Não obrigatoriamente. Um guia de cobertura pode ser mais simples de manter. Crie uma página própria quando consegue responder a perguntas específicas daquela área sem repetir a mesma oferta só mudando o endereço.",
  },
  {
    slug: "agencia-digital-em-curitiba",
    title: "Agência digital em Curitiba: site, divulgação e presença no Google",
    description:
      "Agência digital em Curitiba com site profissional por R$ 1.680, hospedagem por 60 meses e divulgação a partir de R$ 220/mês em 11 bairros ou regiões.",
    intro:
      "A GF10 é a frente de criação de sites da Suprema Sites Express, com foco em Curitiba, atendimento remoto na Região Metropolitana e em todo o Brasil. O trabalho junta três frentes que costumam andar separadas: um site profissional próprio, conteúdo que explica o que sua empresa faz e divulgação contínua por bairro ou região para ser encontrada no Google e nas respostas das IAs. Sem promessa de posição: o que entregamos é estrutura, conteúdo e constância para disputar essas buscas.",
    related: "seo-tecnico",
    sections: [
      {
        title: "Quanto custa: valores publicados, sem surpresa",
        text: "O site profissional custa R$ 1.680 em pagamento único, com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão. A divulgação mensal parte de R$ 220/mês, com mínimo de 11 bairros ou regiões, para manter páginas e conteúdo atualizados nas localidades onde sua empresa atende. Lojas virtuais, aplicativos e sistemas web são avaliados por escopo, porque catálogo, pagamento, entrega e integrações mudam o tamanho do projeto. Antes de fechar, você sabe o que entra, o que é recorrente e quem fica com os acessos do domínio e do site.",
      },
      {
        title: "Site profissional: a base que você controla",
        text: "Rede social apresenta, WhatsApp conversa, mas quem organiza a oferta é o site: serviços explicados um a um, área de atendimento real, fotos e exemplos autorizados, perguntas frequentes e botão de WhatsApp com contexto em cada página. O site é responsivo, rápido no celular e escrito para quem pesquisa no Google e para os sistemas de IA que resumem respostas. Se sua empresa atende no Batel, no Portão, no Pinheirinho ou no Água Verde, a cobertura é descrita como atendimento real, sem inventar filial em cada bairro.",
      },
      {
        title: "Divulgação por bairro e região: presença contínua",
        text: "Publicar o site é o começo. A divulgação a partir de R$ 220/mês mantém o conteúdo vivo: novas páginas de serviço e localidade, artigos que respondem às dúvidas dos clientes, hubs para as buscas que as pessoas realmente fazem e atualização do que muda na empresa. É esse ritmo que ajuda o Google e as IAs a entenderem onde você atende e pelo que deve ser lembrado. Quem já tem site ou marketing costuma parar de postar; a rotina contínua é justamente o que a GF10 faz por você, semana após semana.",
      },
      {
        title: "Como comparar agências digitais em Curitiba",
        text: "Compare entregas, não só mensalidade: quantas páginas e textos entram, quem produz o conteúdo, se há páginas por bairro ou região, como o contato chega ao seu WhatsApp, quem controla domínio e acessos e o que acontece se você encerrar. Pergunte também como a agência mede resultado: visitas sozinhas não pagam conta; o que importa é conversa qualificada. Na GF10, os valores do site profissional e da divulgação estão publicados nesta página para você comparar com qualquer proposta, item a item.",
      },
      {
        title: "Outras pessoas pesquisaram",
        text: "Quem procura agência digital em Curitiba também pesquisa: criação de sites em Curitiba, quanto custa um site profissional, site para empresa de serviços, divulgação no Google para empresas locais, site sem mensalidade, agência de marketing digital em Curitiba e como aparecer nas respostas das IAs. Cada uma dessas buscas pede uma página que responda direto, com preço quando ele existe e sem rodeio. É assim que organizamos o conteúdo dos clientes e o nosso: uma intenção de busca por página, resposta clara logo no início e caminho curto até o WhatsApp.",
      },
      {
        title: "Perguntas frequentes sobre a GF10 em Curitiba",
        text: "Vocês atendem fora de Curitiba? Sim, o projeto é conduzido remotamente para a Região Metropolitana e todo o Brasil. O site tem mensalidade? A criação é pagamento único de R$ 1.680 com 60 meses de hospedagem incluídos; a divulgação mensal é um serviço separado, a partir de R$ 220/mês. Vocês garantem primeira posição no Google? Não, nenhuma agência séria garante; garantimos estrutura, conteúdo e rotina de atualização. Preciso já ter textos e fotos? Não, organizamos o material com você a partir do que a empresa já tem. Como começo? Pelo WhatsApp (41) 99272-1004, contando o que sua empresa faz e onde atende.",
      },
    ],
    question: "Quanto custa contratar a GF10 em Curitiba?",
    answer:
      "O site profissional custa R$ 1.680 em pagamento único, com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão. A divulgação contínua parte de R$ 220/mês, com mínimo de 11 bairros ou regiões. Lojas, aplicativos e sistemas são orçados por escopo.",
  },
  {
    slug: "criacao-de-sites-em-sao-jose-dos-pinhais",
    title: "Criação de sites em São José dos Pinhais e na Região Metropolitana",
    description:
      "Criação de sites em São José dos Pinhais e na RMC: site profissional por R$ 1.680 com 60 meses de hospedagem e divulgação a partir de R$ 220/mês.",
    intro:
      "Sua empresa atende em São José dos Pinhais, Colombo, Pinhais, Araucária ou outra cidade da Região Metropolitana de Curitiba? A GF10 cria sites profissionais com atendimento remoto, conteúdo por serviço e por localidade e contato direto pelo WhatsApp. O objetivo é simples: quando alguém pesquisar pelo seu serviço na sua cidade, encontrar uma página clara que explique o que você faz, onde atende e como pedir orçamento.",
    related: "sites-e-landing-pages",
    sections: [
      {
        title: "Site para quem atende em São José dos Pinhais",
        text: "Quem procura um serviço em São José dos Pinhais quer confirmar três coisas: se você atende na região dele, o que está incluído e como falar com você. O site organiza isso por serviço e por área real de atendimento, seja no Centro, no Afonso Pena, no Guatupê, na Costeira ou em outro bairro, sem inventar unidade onde não existe. Se o atendimento é por visita, entrega ou retirada, as condições aparecem na página; se é remoto, isso fica explícito.",
      },
      {
        title: "Investimento publicado para a Região Metropolitana",
        text: "O site profissional custa R$ 1.680 em pagamento único, com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão. Para continuar aparecendo, a divulgação mensal parte de R$ 220/mês, com mínimo de 11 bairros ou regiões, mantendo páginas e artigos atualizados nas cidades onde sua empresa realmente trabalha. Lojas virtuais, aplicativos e sistemas web são avaliados por escopo antes de qualquer valor.",
      },
      {
        title: "Curitiba e RMC: uma cobertura, várias buscas",
        text: "Muita empresa da Região Metropolitana atende Curitiba e as cidades vizinhas ao mesmo tempo. O site pode explicar essa cobertura com páginas próprias para cada cidade atendida, como São José dos Pinhais, Colombo, Pinhais, Araucária, Fazenda Rio Grande, Campo Largo, Almirante Tamandaré, Quatro Barras e Campina Grande do Sul, sempre com conteúdo útil e diferente para cada contexto, nunca a mesma página trocando só o nome da cidade. Assim, quem pesquisa em cada localidade encontra a resposta certa e chega ao seu WhatsApp com contexto.",
      },
      {
        title: "Do Instagram e WhatsApp para o site próprio",
        text: "Se hoje seus clientes chegam por indicação, Instagram e WhatsApp, o site entra para organizar o que essas conversas repetem: serviços, exemplos, área atendida e dúvidas frequentes. O link do site vai para o perfil social, para a assinatura e para o Perfil da Empresa no Google, e cada página leva ao WhatsApp já dizendo qual serviço despertou interesse. Você não abandona o que funciona; ganha um endereço próprio que o Google e as IAs conseguem ler, citar e recomendar.",
      },
      {
        title: "Perguntas frequentes de empresas da RMC",
        text: "Vocês vêm até minha empresa? O projeto é conduzido remotamente, com briefing, materiais e aprovações pelo WhatsApp, o que funciona igual para São José dos Pinhais e para qualquer cidade da região. Preciso de uma página para cada cidade? Só onde há atendimento real e conteúdo próprio; começamos pelas localidades prioritárias. O site aparece no Google? Trabalhamos estrutura, conteúdo e divulgação contínua para disputar as buscas, sem prometer posição. Como começo? Pelo WhatsApp (41) 99272-1004, contando seu serviço e as cidades que atende.",
      },
    ],
    question: "Quanto custa um site para empresa em São José dos Pinhais?",
    answer:
      "O site profissional custa R$ 1.680 em pagamento único, com 60 meses de hospedagem incluídos, ou R$ 2.290 em 12x no cartão. A divulgação mensal por bairros e regiões parte de R$ 220/mês, com mínimo de 11 localidades.",
  },

];

export const startRelatedLinks = [
  {
    path: "/guias/planejar-site",
    label: "Definir objetivo e organizar o projeto",
  },
  {
    path: "/guias/preparar-materiais",
    label: "Preparar domínio, textos e fotos",
  },
  {
    path: "/guias/medir-e-melhorar",
    label: "Avaliar resultados depois da publicação",
  },
];
