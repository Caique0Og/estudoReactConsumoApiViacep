import { useState } from "react";

function App() {
  const [cep, setCep] = useState("");
  const [endereco, setEndereco] = useState(null);
  const [erro, setErro] = useState(null);

  const buscarCEP = async () => {
    if (!cep) return;
    try {
      setErro(null);
      const response = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await response.json();
      if (data.erro) {
        setErro("CEP não encontrado.");
        setEndereco(null);
      } else {
        setEndereco(data);
      }
    } catch {
      setErro("Erro ao consultar o CEP.");
      setEndereco(null);
    }
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Consulta CEP ViaCEP</h1>
      <input
        type="text"
        placeholder="Digite o CEP (somente números)"
        value={cep}
        onChange={(e) => setCep(e.target.value)}
        maxLength={8}
      />
      <button onClick={buscarCEP}>Buscar</button>

      {erro && <p style={{ color: "red" }}>{erro}</p>}
      {endereco && (
        <div style={{ marginTop: "1rem" }}>
          <p><b>Logradouro:</b> {endereco.logradouro}</p>
          <p><b>Bairro:</b> {endereco.bairro}</p>
          <p><b>Cidade:</b> {endereco.localidade}</p>
          <p><b>Estado:</b> {endereco.uf}</p>
        </div>
      )}
    </div>
  );
}

export default App;
