import './App.css'
import Navbar from './components/navbar/Navbar.jsx'
import aranha from './assets/aranha.png'

function App() {
  return (
    <>
      <Navbar />
      <div className="app-container">
        <div className="drop-container">
          <div className="linha-404">
            <h1 className="numero">4</h1>
            <img src={aranha} alt="Imagem animada" className="animada" />
            <h1 className="numero">4</h1>
          </div>
          <h2 className="texto">Página não encontrada!</h2>
        </div>
      </div>
    </>
  )
}

export default App
