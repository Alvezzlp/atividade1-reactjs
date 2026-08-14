# 👕 Fashion Clothes - Product Card

Um projeto simples em **React** desenvolvido para exibir as informações de um produto de moda urbana/streetwear de forma dinâmica utilizando variáveis no componente principal.

---

## 📌 Sobre o Projeto

O **Fashion Clothes** é uma aplicação web focada no gerenciamento/exibição da ficha técnica de vestuário. No exemplo atual, o projeto exibe os detalhes da calça **Long Flare Jeans Stalker**, desenvolvida pela marca **Hard Jeans Santo**.

---

## 🚀 Tecnologias Utilizadas

- **[React](https://react.dev/)**: Biblioteca JavaScript para construção da interface.
- **CSS3**: Estilização do componente (`App.css`).
- **Vite / Create React App**: Ambiente de desenvolvimento frontend.

---

## 📝 Funcionalidades

- Exibição do título da loja/vitrine.
- Renderização dinâmica do **nome**, **descrição detalhada**, **preço** e **marca** do produto através do JSX.

---

## 📦 Como Executar o Projeto

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) e um gerenciador de pacotes (npm ou yarn) instalados em sua máquina.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/seu-repositorio.git](https://github.com/seu-usuario/seu-repositorio.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd seu-repositorio
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   # ou `npm start` caso utilize Create React App
   ```

5. Abra o navegador no endereço indicado no terminal (geralmente `http://localhost:5173`).

---

## 💻 Estrutura do Componente Principal (`App.jsx`)

```jsx
import './App.css'

function App() {
  const nome = "Long Flare Jeans Stalker"
  const descricao = " Calça jeans masculina em tecido grosso 14oz..."
  const marca = "Hard Jeans Santo"
  const preco = 500

  return (
    <>
      <h1>Fashion Clothes</h1>
      <h3>Nome: {nome}</h3>
      <p>Descrição: {descricao}</p>
      <h3>Preço: R$ {preco},00</h3>
      <h3>Made by: {marca}</h3>
    </>
  )
}

export default App
```

---

## 🤝 Contribuição

Contribuições são sempre bem-vindas! Se quiser propor melhorias (como adicionar imagens dos produtos, carrinho de compras ou novos estilos):

1. Faça um **Fork** do projeto.
2. Crie uma nova branch (`git checkout -b feature/nova-feature`).
3. Faça o **Commit** das suas alterações (`git commit -m 'Add: nova funcionalidade'`).
4. Envie para o repositório remoto (`git push origin feature/nova-feature`).
5. Abra um **Pull Request**.

---
