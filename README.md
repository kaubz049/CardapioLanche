# Cardápio de Lanches UNISEP

## Objetivo
Aplicação web desenvolvida para o gerenciamento de um cardápio de lanches, com controle de acesso e gestão de usuários.

## Release 3 - Controle de Usuários e Segurança
Esta versão implementa a camada de segurança e gestão administrativa:
- **Autenticação**: Sistema de login integrado ao Firebase.
- **Controle de Sessão**: Persistência do estado do usuário logado via `localStorage` e `BehaviorSubject`.
- **Auth Guard**: Proteção de rotas privadas (Cardápio e Usuários), permitindo acesso apenas a usuários autenticados.
- **CRUD de Usuários**: Módulo completo para Cadastro, Listagem, Edição e Exclusão de usuários do sistema.
- **Segurança de Interface**: Header dinâmico que exibe informações do usuário e opções de Logout.

## Tecnologias Utilizadas
- Angular 20+
- TypeScript
- Firebase Realtime Database (REST API)
- Angular Router (Lazy Loading & Guards)
- Angular Forms (Reactive Forms)
- HttpClient & RxJS (BehaviorSubject)

## Instruções de Execução
1. Instale as dependências:
   ```bash
   npm install
   ```
2. **Configuração do Firebase**:
   - O projeto já está configurado para o banco de dados do projeto.
   - Certifique-se de que as regras do Firebase permitem leitura/escrita.
3. Inicie o servidor:
   ```bash
   npm start
   ```
4. **Acesso**:
   - Para acessar o sistema, utilize um usuário cadastrado no Firebase ou cadastre o primeiro usuário diretamente no banco de dados para o primeiro acesso.

## Link da Aplicação Online
https://cardapiolanches-11e5e.web.app