# React Movies

Aplicação web para descoberta de filmes, construída com React, TypeScript e Vite, consumindo a API pública do [The Movie Database (TMDB)](https://www.themoviedb.org/documentation/api). Permite visualizar filmes populares e de ação, buscar filmes por nome e ver detalhes (elenco, equipe, sinopse, etc.) de cada título.

## Índice

- [Funcionalidades](#funcionalidades)
- [Instruções de uso](#instruções-de-uso)
- [Scripts disponíveis](#scripts-disponíveis)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Sobre bibliotecas externas](#sobre-bibliotecas-externas)

## Funcionalidades

- Listagem de filmes populares e de ação na página inicial.
- Busca de filmes por texto, com debounce, limitada a 10 resultados exibidos.
- Página de detalhes do filme com informações completas e elenco/equipe.
- Tema claro/escuro (light/dark mode).

## Instruções de uso

### Pré-requisitos

- [Node.js](https://nodejs.org/) 18 ou superior
- Uma chave de API gratuita do TMDB ([como obter](https://www.themoviedb.org/settings/api))

### Instalação

```bash
# clonar o repositório
git clone <url-do-repositorio>
cd react-movies

# instalar dependências
npm install
```

### Configuração de variáveis de ambiente

Crie um arquivo `.env.local` na raiz do projeto (esse arquivo é ignorado pelo git) com sua chave da API do TMDB:

```
VITE_TMDB_API_KEY=sua_chave_aqui
```

O arquivo `.env` já existente serve apenas como modelo/exemplo (`VITE_TMDB_API_KEY=your_api_key_here`) e não deve conter chaves reais.

### Rodando localmente

```bash
npm run dev
```

A aplicação ficará disponível em `http://localhost:5173` (porta padrão do Vite).

### Build de produção

```bash
npm run build
npm run preview
```

## Scripts disponíveis

| Script | Descrição |
| --- | --- |
| `npm run dev` | Inicia o servidor de desenvolvimento com hot reload |
| `npm run build` | Compila TypeScript e gera o build de produção |
| `npm run preview` | Serve localmente o build de produção gerado |
| `npm run lint` | Executa o ESLint em todo o projeto |

## Estrutura do projeto

```
src/
├── components/       # Componentes reutilizáveis (SearchBar, BannerCarousel, UI base do Chakra)
├── constants/        # Constantes globais (ex.: URL base de imagens do TMDB)
├── hooks/            # Hooks customizados (useDebounce, useSearchMovies)
├── models/           # Tipos/interfaces TypeScript (Movie, MovieDetails, Actor, CrewMember)
├── pages/            # Páginas da aplicação (HomePage, DetailsPage)
└── services/         # Camada de acesso à API do TMDB (movieService)
```

## Sobre bibliotecas externas

| Biblioteca | Motivo de uso | Benefícios trazidos |
| --- | --- | --- |
| **[React](https://react.dev/)** | Biblioteca base para construção da interface, usando componentes e um modelo declarativo de UI. | Ecossistema maduro, componentização, e reatividade eficiente por meio do virtual DOM. |
| **[TypeScript](https://www.typescriptlang.org/)** | Tipagem estática sobre o JavaScript, usada em todo o código do projeto. | Detecta erros em tempo de desenvolvimento (ex.: acesso a propriedades inexistentes de `Movie`), melhora o autocomplete e facilita a manutenção do código à medida que o projeto cresce. |
| **[Vite](https://vite.dev/)** | Ferramenta de build e servidor de desenvolvimento do projeto. | Inicialização e hot reload extremamente rápidos (via ESM nativo), build otimizado para produção e configuração mínima comparado a bundlers tradicionais como Webpack. |
| **[Chakra UI](https://chakra-ui.com/)** (`@chakra-ui/react`) | Biblioteca de componentes de UI usada para toda a interface (Container, Grid, Input, Spinner, etc.). | Componentes acessíveis (a11y) e responsivos prontos para uso, sistema de tema consistente (incluindo dark mode) e produtividade maior do que estilizar tudo do zero em CSS. |
| **[Emotion](https://emotion.sh/)** (`@emotion/react`) | Dependência exigida pelo Chakra UI para estilização via CSS-in-JS. | Permite estilos dinâmicos baseados em props/tema com bom desempenho, é a engine de estilização usada internamente pelo Chakra. |
| **[next-themes](https://github.com/pacocoursey/next-themes)** | Gerenciamento do tema claro/escuro da aplicação. | Persiste a preferência do usuário, evita "flash" de tema incorreto ao carregar a página e integra-se facilmente com o `color-mode` do Chakra UI. |
| **[React Router](https://reactrouter.com/)** (`react-router-dom`) | Roteamento entre a página inicial (`/`) e a página de detalhes (`/details/:id`). | Navegação client-side sem recarregar a página, URLs dedicadas e compartilháveis para cada filme, e suporte a parâmetros de rota. |
| **[React Icons](https://react-icons.github.io/react-icons/)** | Fornece os ícones usados na interface (ex.: navegação, ações). | Grande variedade de ícones prontos de múltiplas bibliotecas (Feather, Font Awesome, etc.) sem precisar gerenciar SVGs manualmente. |
| **[ESLint](https://eslint.org/)** + **typescript-eslint** | Linting do código TypeScript/React em modo de desenvolvimento. | Garante padronização e detecta problemas comuns (hooks mal utilizados, variáveis não usadas, etc.) antes que cheguem ao build. |

### Bibliotecas de acesso a dados

O projeto **não** usa uma biblioteca de fetching de dados (como React Query/SWR). As chamadas à API do TMDB são feitas diretamente com `fetch` na camada `src/services/movies.service.ts`, e o estado de loading/erro é gerenciado manualmente com hooks (`useState`/`useEffect`), incluindo um hook customizado (`useSearchMovies`) com debounce (`useDebounce`) para a busca. Essa escolha mantém o projeto simples e sem dependências adicionais, adequado ao escopo atual da aplicação.
