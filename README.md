# Cardápio de Lanches UNISEP

## Objetivo
Aplicação web desenvolvida para o gerenciamento de um cardápio de lanches, permitindo o controle completo (CRUD) de itens, com funcionalidades de busca, filtros e visualização detalhada.

## Release 1 - CRUD da Entidade Principal
Esta versão contempla todos os requisitos obrigatórios do primeiro marco do projeto:
- **Estrutura inicial**: Projeto Angular 20+ com componentes standalone.
- **Layout**: Design responsivo com Menu de Navegação, Home, Listagem e Formulários.
- **CRUD Completo**: Cadastro, Listagem, Edição e Exclusão de lanches.
- **Página de Detalhes**: Visualização individual de cada item do cardápio.
- **Busca e Filtros**: Filtro por nome e categoria na listagem.
- **Reactive Forms**: Utilização de formulários reativos com validações.
- **Pipe Customizado**: `MoedaBrPipe` para formatação de valores em Real (R$).
- **Diretiva Customizada**: `DestaqueDirective` para efeitos visuais na interação com o usuário.
- **Lazy Loading**: Rotas configuradas para carregamento sob demanda.

## Tecnologias Utilizadas
- Angular 20+
- TypeScript
- Angular Router (Lazy Loading)
- Angular Forms (Reactive Forms)
- LocalStorage (Persistência temporária para Release 1)

## Instruções de Execução
1. Instale as dependências:
   ```bash
   npm install
   ```
2. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```
3. Acesse a aplicação em: `http://localhost:4200`
