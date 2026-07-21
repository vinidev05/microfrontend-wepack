# 🍽️ Sistema de Pedidos com Microfrontends

Projeto desenvolvido utilizando **React**, **TypeScript**, **Rsbuild** e **Module Federation 2.0**, demonstrando a arquitetura de Microfrontends.

## 📋 Objetivo

O projeto foi dividido em três aplicações independentes:

- **Container** → aplicação principal responsável por integrar os microfrontends.
- **Cardápio** → responsável por listar os pratos disponíveis.
- **Pedido** → responsável por exibir os itens adicionados ao carrinho.

A comunicação entre os microfrontends acontece através de eventos utilizando `CustomEvent`.

---

## 🚀 Tecnologias

- React 19
- TypeScript
- Rsbuild
- Module Federation 2.0
- CSS3

---

## 📂 Estrutura do projeto

```
Microfrontend-Wepack
│
├── container
│
├── micro-cardapio
│   └── cardapio
│
└── micro-pedido
    └── pedido
```

---

## ⚙️ Como executar

Clone o repositório:

```bash
git clone <url-do-repositorio>
```

Entre em cada projeto e instale as dependências:

```bash
npm install
```

Execute os três projetos:

### Container

```bash
npm run dev
```

Porta:

```
http://localhost:3000
```

### Cardápio

```bash
npm run dev
```

Porta:

```
http://localhost:3001
```

### Pedido

```bash
npm run dev
```

Porta:

```
http://localhost:3002
```

---

## 💡 Funcionamento

O usuário visualiza o Cardápio no Container.

Ao clicar em **Adicionar ao pedido**, um evento é disparado:

```ts
window.dispatchEvent(
    new CustomEvent("adicionar-pedido")
)
```

O microfrontend Pedido escuta esse evento e atualiza sua lista automaticamente.

---

## 📸 Demonstração

- Cardápio integrado ao Container
- Pedido atualizado em tempo real
- Comunicação entre Microfrontends utilizando Module Federation

---

## ✅ Resultado

Projeto desenvolvido com sucesso utilizando arquitetura baseada em Microfrontends, permitindo que aplicações independentes sejam carregadas dinamicamente pelo Container, compartilhando componentes e eventos entre si.

---

## 👨‍💻 Autor

Vinícius Eduardo