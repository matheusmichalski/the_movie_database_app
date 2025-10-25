# The Movie Database App

Aplicação Vue 3 que consome a API do TMDB para listar filmes e séries em português do Brasil. A interface permite navegar por gêneros, visualizar pôsteres e acessar detalhes completos de cada título.

## Principais recursos

- Navegação por gêneros para filmes e séries, com carregamento dinâmico.
- Listagem com pôster, título, data de lançamento e gêneros relacionados.
- Detalhes completos de filmes e séries (sinopse, avaliação, orçamento, produtoras, temporadas etc.).
- Indicadores de carregamento e mensagens de erro centralizadas via Pinia.
- Integração com a API do TMDB usando Axios.

## Tecnologias

- [Vue 3](https://vuejs.org/) + [Vite](https://vitejs.dev/)
- [Pinia](https://pinia.vuejs.org/) para gerenciamento de estado
- [Vue Router](https://router.vuejs.org/) para navegação
- [Axios](https://axios-http.com/) para requisições HTTP
- [vue-loading-overlay](https://github.com/ankurk91/vue-loading-overlay) para feedback de carregamento

## Pré-requisitos

- Node.js 18+ e npm
- Chave de API do [The Movie Database](https://www.themoviedb.org/documentation/api)

Crie um arquivo `.env` na raiz (ou ajuste o existente) com a sua chave de acesso:

```env
VITE_TMDB_API_KEY=<sua_chave_tmdb_aqui>
```

> Utilize uma API Key com permissão de leitura (Bearer Token v4).

## Como executar

| Etapa | Comando         | Descrição                                                  |
| ----- | --------------- | ---------------------------------------------------------- |
| 1     | `npm install`   | Instala as dependências do projeto                         |
| 2     | `npm run dev`   | Inicia o servidor de desenvolvimento (porta padrão `5173`) |
| 3     | `npm run lint`  | Executa o ESLint e corrige problemas simples               |
| 4     | `npm run build` | Gera o bundle otimizado para produção                      |

## Estrutura resumida

```
src/
├── stores/        # Estado global (gêneros, filmes, séries)
├── views/         # Telas principais (home, listagens, detalhes)
├── router/        # Rotas nomeadas (MovieDetails, TvDetails etc.)
├── plugins/axios  # Instância Axios configurada com base URL do TMDB
└── utils/         # Funções utilitárias (ex.: formatação de data)
```
