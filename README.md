# Portfólio · Lorenzo Silva

Site pessoal para apresentar minha experiência e meus projetos na área de desenvolvimento de software.

**Ao vivo:** https://lorenzosilva-dev.vercel.app

![Prévia do portfólio](preview.png)

## Sobre o projeto

Sou de Cachoeiro de Itapemirim (ES), tenho experiência em rotinas administrativas e estou retomando a faculdade de Análise e Desenvolvimento de Sistemas, com foco em Java, Spring e SQL.

Este portfólio é o meu primeiro projeto publicado com versionamento no GitHub. Ele cresce junto com o meu estudo: cada versão traz uma técnica nova de front-end.

## Funcionalidades

- Tema claro e escuro, com a escolha salva no navegador (`localStorage`)
- Fundo animado desenhado em `canvas`
- Efeito de digitação no topo da página
- Painel do projeto que inclina em 3D conforme o mouse
- Animações de entrada ao rolar a página (`IntersectionObserver`)
- Contadores animados, barra de progresso de rolagem e menu que destaca a seção atual
- Cabeçalho que some ao rolar para baixo e volta ao rolar para cima
- Faixa de tecnologias em movimento contínuo
- Layout responsivo (computador e celular)
- Respeita a preferência do sistema por menos movimento (`prefers-reduced-motion`)

## Tecnologias

- **HTML5**: estrutura semântica
- **CSS3**: variáveis, Grid, Flexbox, `@keyframes`, `@property`, máscaras e media queries
- **JavaScript** puro, sem frameworks
- **Vercel**: hospedagem, com deploy automático a cada commit
- **GitHub**: versionamento

## Estrutura

```
.
├── index.html       # estrutura e conteúdo da página
├── style.css        # estilos e animações
├── script.js        # interações
├── curriculo.pdf    # currículo para download
├── foto.jpg         # foto de perfil
├── ren-sures.png    # imagem ilustrativa do projeto REN SURES
├── favicon.svg      # ícone da aba do navegador
├── favicon.png      # versão em PNG do ícone
├── og-image.jpg     # imagem de prévia ao compartilhar o link
└── preview.png      # prévia usada neste README
```

## Como rodar localmente

Não precisa instalar nada. Baixe os arquivos e abra o `index.html` no navegador.

Se preferir um servidor local (com Python instalado):

```bash
python -m http.server 8000
```

Depois, acesse http://localhost:8000.

## Como foi feito

O site foi desenvolvido por mim com o apoio de IA (Claude), em formato de aprendizado. O código é comentado em português e estou estudando cada técnica usada, para conseguir explicar e evoluir o projeto sozinho.

### Uso de IA no desenvolvimento

Uso IA como apoio para construir e aprender. Meu papel no processo:

- descrever o que preciso, com requisitos claros;
- revisar e testar o resultado no site publicado;
- pedir ajustes e decidir entre as opções;
- estudar o código gerado e manter uma lista de estudos;
- publicar e atualizar o projeto (GitHub e Vercel);
- cuidar de detalhes como privacidade, nomes neutros e dados fictícios.

Ainda estou em aprendizado: o objetivo é conseguir explicar e evoluir cada parte do código sozinho. Esse processo também aparece na seção "Como eu uso IA" do site.

## Sobre o REN SURES

O REN SURES é um sistema web de registro financeiro que desenvolvi com apoio de IA, publicado na Vercel com banco de dados no Supabase. O código fica em um repositório privado, e a imagem exibida no portfólio é apenas ilustrativa, com valores fictícios.

## Próximos passos

- [x] Base do site com HTML, CSS e JavaScript
- [x] Publicação com GitHub e Vercel
- [ ] Dominar o código do REN SURES (ler, explicar e refatorar)
- [ ] Criar uma API REST própria com Java e Spring
- [ ] Estudar modelagem de dados e consultas em SQL
- [ ] Publicar novos projetos aqui

## Contato

- E-mail: lorenzosilva.dev@gmail.com
- GitHub: https://github.com/lorenzo-codes
