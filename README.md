# Essenza Odontologia

Landing page comercial de uma clínica fictícia. O projeto apresenta tratamentos, explica a jornada do paciente e prepara solicitações de avaliação para o WhatsApp. O conceito visual reúne fotografia editorial, composição assimétrica e uma paleta inspirada em materiais naturais.

## Identidade

| Cor | Uso |
| --- | --- |
| `#F7F5EF` | Marfim de fundo |
| `#183C35` | Verde profundo da marca |
| `#A5B8A4` | Verde sálvia |
| `#C4A477` | Dourado suave |
| `#242424` | Texto principal |

Cormorant Garamond nos títulos e Manrope no corpo e na interface. As fotografias representam ambientes e pessoas ilustrativos.

## Tecnologias e funcionalidades

- HTML5 semântico, CSS3 com Grid, Flexbox e variáveis, e JavaScript Vanilla. Sem dependências de execução.
- Layout responsivo, menu mobile, FAQ nativo, galeria com botões, setas, Home, End e gestos horizontais.
- Formulário com validação de nome, telefone brasileiro, seleção de opções e consentimento. O pedido depende da confirmação da clínica.
- Mensagens específicas por tratamento, formulário e botão flutuante de WhatsApp.
- Prévia local no modo demonstrativo, políticas de privacidade acessíveis, imagens WebP, fontes locais, metadados básicos e suporte a movimento reduzido.

## Execução local

Abra `index.html` diretamente ou, com Python 3 instalado, execute o comando abaixo a partir da raiz do projeto. Acesse `http://localhost:8000`.

```sh
python -m http.server 8000
```

O formulário demonstrativo usa dados fictícios e mostra o texto preparado sem abrir o WhatsApp. Para ativar um destinatário próprio, edite `js/config.js`.

| Chave | Configuração |
| --- | --- |
| `clinicName` | Nome apresentado nas mensagens |
| `demo` | Mantenha `true` no portfólio. Use `false` para ativar o contato próprio |
| `whatsappNumber` | DDI, DDD e número, apenas dígitos |
| `displayPhone`, `email`, `address`, `hours` | Dados de contato e funcionamento |
| `privacyEmail`, `privacyPolicyUrl` | Canal para dúvidas sobre dados e URL da política aplicável |

O WhatsApp recebe o texto para compor a mensagem ao abrir o link. A clínica recebe a mensagem quando o visitante a envia. O site não mantém banco de dados, cookies de análise nem registros de agendamento. Para uso por uma operação real, revise o conteúdo, a identificação profissional aplicável e a política de privacidade com a clínica responsável. Consulte o [Código de Ética Odontológica](https://website.cfo.org.br/wp-content/uploads/2018/03/codigo_etica.pdf) e a [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709compilado.htm).

## Cloudflare Pages

1. Envie o conteúdo da pasta `essenza-odontologia` para a raiz de um repositório Git.
2. Em **Workers & Pages**, crie um projeto Pages e conecte o repositório. Selecione a branch de produção, normalmente `main`.
3. Selecione **None** como preset. Use `exit 0` como comando de build e `.` como diretório de saída. Se o repositório contiver a pasta do projeto como subdiretório, configure-a como raiz do projeto.
4. Após o deploy, abra a URL `pages.dev` e confira o formulário em modo demonstrativo ou com o contato configurado.

O projeto também pode ser publicado por upload direto da pasta extraída. Consulte o [guia de HTML estático do Cloudflare Pages](https://developers.cloudflare.com/pages/framework-guides/deploy-anything/).

## Skills e desempenho

As três instalações por `npx` falharam porque o executável estava indisponível. A documentação dos repositórios foi consultada diretamente para orientar a composição editorial, o uso de fotografia, a hierarquia visual, os estados de foco e a navegação por teclado. [Taste Skill](https://github.com/Leonxlnx/taste-skill/tree/HEAD/skills/taste-skill), [Vercel Web Interface Guidelines](https://github.com/vercel-labs/agent-skills/tree/HEAD/skills/web-design-guidelines), [Editorial Design System](https://github.com/bergside/awesome-design-skills/tree/HEAD/skills/editorial).

A meta de Lighthouse é superar 90. A pontuação depende da auditoria e das condições da publicação.
