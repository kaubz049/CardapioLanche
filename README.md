# Cardápio de Lanches UNISEP

## Objetivo
Aplicação web desenvolvida para o gerenciamento de um cardápio de lanches, permitindo o controle completo (CRUD) de itens, com funcionalidades de busca, filtros e visualização detalhada.

## Release 2 - Integração com Firebase
Esta versão contempla a migração da persistência para a nuvem:
- **Integração Firebase**: Migração do LocalStorage para o Firebase Realtime Database.
- **HttpClient**: Utilização do módulo HTTP do Angular para comunicação REST com o Firebase.
- **CRUD na Nuvem**: Operações de Inserção, Consulta, Alteração e Exclusão persistidas remotamente.
- **Tratamento de Erros**: Implementação de feedbacks visuais para estados de carregamento e erros de API.
- **Lazy Loading**: Manutenção da estrutura modular com carregamento sob demanda.

## Tecnologias Utilizadas
- Angular 20+
- TypeScript
- Firebase Realtime Database (REST API)
- Angular Router (Lazy Loading)
- Angular Forms (Reactive Forms)
- HttpClient

## Instruções de Execução
1. Instale as dependências:
   ```bash
   npm install
   ```
2. **Configuração do Firebase**:
   - Abra o arquivo `src/app/core/services/lanche-api.ts`.
   - Substitua a variável `apiUrl` pela URL do seu projeto no Firebase Realtime Database.
3. Inicie o servidor de desenvolvimento:
   ```bash
   npm start
   ```
4. Acesse a aplicação em: `http://localhost:4200`
