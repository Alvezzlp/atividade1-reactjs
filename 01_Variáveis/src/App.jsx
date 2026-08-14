import './App.css'

function App() {
  // Declaração de variáveis
    const nome = "Long Flare Jeans Stalker"
    const descricao = " Calça jeans masculina em tecido grosso 14oz na cor preta levemente estonada e detalhes de riscas de laser e desgaste dégradé acinzentado na frente e nas costas. Possui detalhes de metais niquelados personalizados. A calça possui uma modelagem long flare 5 bolsos que segue justa na cintura, se estendendo após o joelho com caimento relaxado e comprido, proporcionando volume de tecido na região dos pés, desenvolvida pela Hard Jeans Santo."
    const marca = "Hard Jeans Santo"
    const preco = 500

  return (
    <>
      <h1>Fashion Clothes</h1>
      <h3>Nome: {nome}</h3>
      <p>Descrição: {descricao}</p>
      <h3>Preço: {preco} </h3>
      <h3>Made by: {marca}</h3>
    </>
  )
}

export default App
