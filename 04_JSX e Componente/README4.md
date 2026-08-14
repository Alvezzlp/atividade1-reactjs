# 🏎️ Lista de Carros - React Component & JSX Rendering

Projeto prático em **React** desenvolvido para exercitar a renderização dinâmica de listas a partir de um *array de objetos* utilizando o método `.map()` do JavaScript dentro do JSX.

---

## 📌 Sobre o Projeto

A aplicação consiste na exibição de um catálogo com **5 carros de luxo**, onde cada veículo possui suas informações empilhadas e organizadas visualmente (Nome em destaque, Modelo, Marca e Preço).

---

## 🚀 Tecnologias Utilizadas

- **[React](https://react.dev/)**: Biblioteca JavaScript para interfaces de usuário.
- **JSX**: Extensão de sintaxe JavaScript para estruturação do componente.
- **CSS3**: Estilização do layout e espaçamento dos cards.
- **Vite / Create React App**: Ambiente de desenvolvimento frontend.

---

## 📂 Estrutura do Projeto

```text
src/
├── components/
│   └── Carro.jsx        # Componente responsável por armazenar e renderizar a lista de carros
├── App.css              # Estilos da aplicação
├── App.jsx              # Componente principal onde o Carro é importado e exibido
└── main.jsx             # Ponto de entrada do React
```

---

## 📝 Componente `Carro.jsx`

O componente possui um array interno contendo os dados dos veículos e os renderiza em blocos organizados:

- **Nome** (em destaque no título do card)
- **Modelo**
- **Marca**
- **Preço**

---

## 💻 Código-Chave

### `Carro.jsx`
```jsx
const Carro = () => {
    // Array de objetos com os carros
    const carros = [
        { id: 1, nome: "Porsche 911 GT3 RS", modelo: "911 GT3 RS", marca: "Porsche", preco: "R$ 1.800.000" },
        { id: 2, nome: "Bugatti Tourbillon", modelo: "Tourbillon", marca: "Bugatti", preco: "R$ 22.000.000" },
        { id: 3, nome: "Ferrari SF90 Stradale", modelo: "SF90 Stradale", marca: "Ferrari", preco: "R$ 7.000.000" },
        { id: 4, nome: "Maserati MC20 Cielo", modelo: "MC20", marca: "Maserati", preco: "R$ 3.000.000" },
        { id: 5, nome: "Lamborghini Revuelto", modelo: "Revuelto", marca: "Lamborghini", preco: "R$ 8.000.000" }
    ]

    return (
        <div>
            <h2>Lista de Carros de Luxo</h2>
            
            {carros.map((carro) => (
                <div key={carro.id} style={{ marginBottom: '20px', textAlign: 'left' }}>
                    <h3>{carro.nome}</h3>
                    <p><strong>Modelo:</strong> {carro.modelo}</p>
                    <p><strong>Marca:</strong> {carro.marca}</p>
                    <p><strong>Preço:</strong> {carro.preco}</p>
                    <hr />
                </div>
            ))}
        </div>
    )
}

export default Carro
```

### `App.jsx`
```jsx
import './App.css'
import Carro from './components/Carro'

function App() {
  return (
    <div className='App'>
      <h1>Garagem de Luxo</h1>
      <Carro/>
    </div>
  )
}

export default App
```

---

## ⚙️ Como Executar o Projeto

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado em seu computador.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/lista-carros-react.git](https://github.com/seu-usuario/lista-carros-react.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd lista-carros-react
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor local:**
   ```bash
   npm run dev
   ```

5. Abra no navegador através do endereço exibido no terminal (geralmente `http://localhost:5173`).

---

## 🧠 Aprendizados

- Uso da função `.map()` do JavaScript para percorrer arrays de objetos no React.
- Atribuição obrigatória da propriedade única `key` para cada elemento gerado na lista.
- Estruturação de JSX com elementos agrupados e alinhados verticalmente (empilhados).
- Retorno obrigatório de elementos JSX encapsulados dentro de um componente funcional.

---
