import { useState, useEffect } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  // Estado que guarda os usuários
  const [usuarios, setUsuarios] = useState([]);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState(null);
  const [count, setCount] = useState(0)

  // Função que busca os dados da API
  async function buscarUsuarios() {
    try {
      setCarregando(true);
      setErro(null);

      const resposta = await fetch("https://jsonplaceholder.typicode.com/users");
      if (!resposta.ok) {
        throw new Error("Erro ao buscar usuários");
      }

      const dados = await resposta.json();
      setUsuarios(dados);
    } catch (e) {
      setErro(e.message);
    } finally {
      setCarregando(false);
    }
  }

  // useEffect = executa algo quando o componente carrega
  useEffect(() => {
    buscarUsuarios();
  }, []);

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <div className="card">
        <button onClick={() => setCount((count) => count + 1)}>
          count is {count}
        </button>
        <p>
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>

      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h1>👥 Lista de Usuários</h1>

        {carregando && <p>Carregando...</p>}
        {erro && <p style={{ color: "red" }}>Erro: {erro}</p>}

        <button onClick={buscarUsuarios} style={{ marginBottom: "10px" }}>
          Recarregar usuários
        </button>

        <ul>
          {usuarios.map((user) => (
            <li key={user.id}>
              <strong>{user.name}</strong> — {user.email} — {user.address.city}
            </li>
          ))}
        </ul>
      </div>
    </>
    
  )
}

export default App
