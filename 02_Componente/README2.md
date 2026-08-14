# 📋 Ficha de Inscrição - React Components

Projeto prático em **React** desenvolvido para exercitar a criação de componentes funcionais, reutilização de código e passagem/definição de propriedades (**Props** e **Default Props**).

---

## 📌 Sobre o Projeto

A aplicação consiste em uma página de **Ficha de Inscrição** que organiza e exibe as informações de um usuário (Nome, Sobrenome, E-mail, Sexo e Idade) utilizando componentes independentes e modularizados no React.

---

## 🚀 Tecnologias Utilizadas

- **[React](https://react.dev/)**: Biblioteca JavaScript para criação de interfaces.
- **JSX**: Sintaxe para renderização da estrutura HTML dentro do JavaScript.
- **CSS3**: Estilização dos componentes (`App.css`).
- **Vite / Create React App**: Ferramenta de build e servidor de desenvolvimento.

---

## 📂 Estrutura do Projeto

```text
src/
├── components/
│   ├── MeuComponente.jsx    # Componente auxiliar de cabeçalho/seção
│   └── DadosUsuario.jsx     # Componente responsável por exibir as informações do usuário
├── App.css                  # Estilos globais
├── App.jsx                  # Componente principal
└── main.jsx                 # Ponto de entrada da aplicação
```

---

## 📝 Funcionalidades e Componentes

### 1. `DadosUsuario.jsx`
Recebe as informações do usuário via **props** com valores padrão (*default values*), exibindo:
- **Nome**
- **Sobrenome**
- **E-mail**
- **Sexo**
- **Idade**

### 2. `MeuComponente.jsx`
Componente simples utilizado para renderizar textos de apoio ou títulos de seções na ficha.

### 3. `App.jsx`
Componente pai que junta e renderiza todos os subcomponentes organizadamente.

---

## 💻 Código-Chave

### `DadosUsuario.jsx`
```jsx
const DadosUsuario = ({
    nome = "Victor", 
    sobrenome = "Silva", 
    email = "victor@email.com", 
    sexo = "Masculino", 
    idade = 17 
}) => {
    return (
        <div className="card-usuario">
            <h3>Perfil do Usuário</h3>
            <p><strong>Nome:</strong> {nome}</p>
            <p><strong>Sobrenome:</strong> {sobrenome}</p>
            <p><strong>E-mail:</strong> {email}</p>
            <p><strong>Sexo:</strong> {sexo}</p>
            <p><strong>Idade:</strong> {idade} anos</p>
        </div>
    )
}

export default DadosUsuario
```

---

## ⚙️ Como Executar o Projeto

### Pré-requisitos
Certifique-se de ter o [Node.js](https://nodejs.org/) instalado.

### Passo a Passo

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/ficha-inscricao-react.git](https://github.com/seu-usuario/ficha-inscricao-react.git)
   ```

2. **Acesse a pasta do projeto:**
   ```bash
   cd ficha-inscricao-react
   ```

3. **Instale as dependências:**
   ```bash
   npm install
   ```

4. **Inicie o servidor local:**
   ```bash
   npm run dev
   ```

5. Abra o navegador no endereço indicado (geralmente `http://localhost:5173`).

---

## 🤝 Aprendizados Destacados

- Declaração e exportação de componentes funcionais.
- Importação correta de componentes JSX sem o uso da extensão na tag (`<DadosUsuario />`).
- Passagem de props e atribuição de valores padrão (Default Props) no parâmetro do componente.

---