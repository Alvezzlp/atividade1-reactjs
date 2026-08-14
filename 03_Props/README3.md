# 👤 Pessoa Props - React Project

Um projeto prático em **React** focado na passagem e manipulação de **Props** (propriedades) e definição de **Default Props** através de desestruturação no componente `Pessoa.jsx`.

---

## 📌 Sobre o Projeto

O objetivo deste projeto é demonstrar como criar componentes reutilizáveis que exibem informações cadastrais dinâmicas. O componente `Pessoa` exibe dados como **Nome**, **Idade**, **Cidade** e **Endereço**, podendo utilizar tanto valores padrões quanto informações personalizadas enviadas pelo componente pai (`App.jsx`).

---

## 🚀 Tecnologias Utilizadas

- **[React](https://react.dev/)**: Biblioteca JavaScript para interfaces de usuário.
- **JSX**: Extensão de sintaxe do JavaScript para estruturação do componente.
- **CSS3**: Estilização dos cards e layout (`App.css`).
- **Vite / Create React App**: Ambiente e servidor de desenvolvimento.

---

## 📂 Estrutura do Projeto

```text
src/
├── components/
│   └── Pessoa.jsx       # Componente responsável por renderizar os dados da pessoa
├── App.css              # Estilos da aplicação
├── App.jsx              # Componente principal onde o Pessoa é renderizado
└── main.jsx             # Ponto de entrada do React
```

---

## 📝 Funcionalidades e Componentes

### Componente `Pessoa.jsx`
Exibe os seguintes campos:
- **Nome** (`string`)
- **Idade** (`number`)
- **Cidade** (`string`)
- **Endereço** (`string`)

Permite a definição de valores padrões (default props) caso nenhuma informação seja passada ao instanciar o componente.

---

## 💻 Código-Chave

### `Pessoa.jsx`
```jsx
const Pessoa = ({ 
    nome = "Ana", 
    idade = 25, 
    cidade = "São Paulo", 
    endereco = "Rua das Flores, 123" 
}) => {
    return (
        <div className="card-pessoa">
            <h2>Dados Pessoais</h2>
            <p><strong>Nome:</strong> {nome}</p>
            <p><strong>Idade:</strong> {idade} anos</p>
            <p><strong>Cidade:</strong> {cidade}</p>
            <p><strong>Endereço:</strong> {endereco}</p>
        </div>
    )
}

export default Pessoa
```

### `App.jsx`
```jsx
import './App.css'
import Pessoa from './components/Pessoa'

function App() {
  return (
    <div className='App'>
      <h1>Cadastro de Pessoas</h1>
      
      {/* Utilizando os valores padrão */}
      <Pessoa/>

      <hr />

      {/* Passando props customizadas */}
      <Pessoa cidade="Rio de Janeiro" endereco="Av. Copacabana, 450" idade="{30}" nome="Carlos Silva"/>
    </div>
  )
}

export default App
```

---

## ⚙️ Como Executar o Projeto

### Pré-requisitos
Ter o [Node.js](https://nodejs.org/) instalado em seu computador.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/pessoa-props-react.git](https://github.com/seu-usuario/pessoa-props-react.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd pessoa-props-react
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Execute o projeto:**
   ```bash
   npm run dev
   ```

5. Abra no navegador através do endereço exibido no terminal (ex: `http://localhost:5173`).

---

## 🧠 Aprendizados

- Conceito de **Props** como forma de enviar dados de um componente pai (`App`) para um filho (`Pessoa`).
- Uso de **Default Props** via parâmetros da função para evitar campos vazios.
- Sintaxe JSX para renderizar variáveis e tipos numéricos (`idade={30}`).

---
