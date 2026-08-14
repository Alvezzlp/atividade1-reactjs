# ⚛️ ATIVIDADE 1 - REACT JS

Repositório contendo os exercícios e atividades desenvolvidos para prática e consolidação dos conceitos fundamentais de **React.js**, como uso de variáveis no JSX, criação de componentes, manipulação de **Props** e renderização de listas dinâmicas.

---

## 📁 Estrutura do Repositório

```text
ATIVIDADE1-REACTJS/
│
├── 01_Variáveis/             # Exercício 1: Exibição de dados com variáveis no JSX (Fashion Clothes)
├── 02_Componente/            # Exercício 2: Ficha de inscrição e componentes (DadosUsuario)
├── 03_Props/                 # Exercício 3: Passagem e validação de propriedades (Pessoa)
├── 04_JSX e Componente/      # Exercício 4: Renderização de listas com .map() (Carro)
│
├── .gitattributes
└── README.md                 # Documentação geral do repositório
```

---

## 📌 Resumo das Atividades

| Pasta | Conteúdo / Atividade | Conceitos Aplicados |
| :--- | :--- | :--- |
| **`01_Variáveis`** | **Fashion Clothes**<br>Exibição dos dados de uma calça jeans em um card de produto. | Declaração de variáveis no componente e interpolação no JSX `{}`. |
| **`02_Componente`** | **Ficha de Inscrição**<br>Exibição dos dados de perfil do usuário (Nome, Sobrenome, E-mail, Sexo e Idade). | Criação e exportação de componentes funcionais em arquivos separados. |
| **`03_Props`** | **Cadastro de Pessoa**<br>Exibição dos dados pessoais (Nome, Idade, Cidade e Endereço). | Passagem de parâmetros via **Props** e definição de **Default Props**. |
| **`04_JSX e Componente`** | **Garagem de Luxo**<br>Listagem verticalizada de 5 carros de luxo (Porsche, Bugatti, Ferrari, Maserati, Lamborghini). | Mapeamento de *array de objetos* com `.map()`, uso de `key` e empilhamento de JSX. |

---

## 🛠️ Tecnologias Utilizadas

- **[React](https://react.dev/)**: Biblioteca JavaScript para criação de interfaces.
- **JavaScript (ES6+)**: Funções arrow, desestruturação de objetos e métodos de array (`.map()`).
- **JSX**: Extensão de sintaxe para mesclar HTML e lógica em JavaScript.
- **Node.js & Vite / CRA**: Gerenciamento e servidor de desenvolvimento.

---

## ⚙️ Como Executar Qualquer uma das Atividades

Como cada pasta representa um projeto/exercício independente:

1. **Clone o repositório:**
   ```bash
   git clone [https://github.com/seu-usuario/ATIVIDADE1-REACTJS.git](https://github.com/seu-usuario/ATIVIDADE1-REACTJS.git)
   ```

2. **Acesse a pasta da atividade desejada:**
   ```bash
   # Exemplo para acessar o exercício 4
   cd "ATIVIDADE1-REACTJS/04_JSX e Componente"
   ```

3. **Instale as dependências da atividade:**
   ```bash
   npm install
   ```

4. **Inicie o servidor de desenvolvimento:**
   ```bash
   npm run dev
   ```

5. Abra o link gerado no terminal no seu navegador (ex: `http://localhost:5173`).

---

## 🧠 Aprendizados Destacados

- Entendimento do ciclo básico de renderização em componentes React.
- Obrigatoriedade da instrução `return (...)` para exibição do JSX.
- Comunicação de dados entre componentes Pai e Filho via **Props**.
- Uso da propriedade única `key` ao renderizar listas iteráveis com o método `.map()`.

---