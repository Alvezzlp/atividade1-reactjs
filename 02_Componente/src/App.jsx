import './App.css'
// Importação do componente
import MeuComponente from './components/MeuComponente'
import DadosUsuario from './components/DadosUsuario'

function App() {

  return (
    <div className='App'>
      <h1>Ficha de Inscrição</h1>
      <MeuComponente />
      <DadosUsuario />
    </div>
  )
}

export default App
