const Pessoa = ({ 
    nome = "Victor", 
    idade = 17, 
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