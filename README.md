# QueryLab — simulador SQL no navegador

Simulador web de bancos relacionais ainda em desenvolvimento. 

## Stack

- Next.js App Router e React com TypeScript
- React Flow (`@xyflow/react`) para o diagrama visual
- PGLite para o banco de dados relacional
- Zustand para estado compartilhado do workspace
- IndexedDB, via `idb`, para salvar workspaces localmente
- Faker.js para geração inicial de dados de exemplo

## Camadas

- `src/presentation`: componentes React e hooks da interface.
- `src/business`: regras e operações do workspace, estado compartilhado com Zustand e engine PGlite.
- `src/persistence`: armazenamento IndexedDB dos workspaces e configuração do diretório persistente do PGlite.

O fluxo de dependências segue `presentation → business → persistence`. As rotas do Next.js ficam em `src/app` e apenas montam a interface.

## Começar

Requer Node.js compatível com a versão instalada do Next.js (16.4.2).

```bash
npm install
npm run dev
```
