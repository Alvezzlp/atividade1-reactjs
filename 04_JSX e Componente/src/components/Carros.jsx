const Carro = () => {
    const carros = [
        { id: 1, nome: "Porsche 911 GT3 RS", modelo: "911 GT3 RS", marca: "Porsche", preco: "R$ 1.800.000" },
        { id: 2, nome: "Bugatti Tourbillon", modelo: "Tourbillon", marca: "Bugatti", preco: "R$ 22.000.000" },
        { id: 3, nome: "Ferrari SF90 Stradale", modelo: "SF90 Stradale", marca: "Ferrari", preco: "R$ 7.000.000" },
        { id: 4, nome: "Maserati MC20 Cielo", modelo: "MC20", marca: "Maserati", preco: "R$ 3.000.000" },
        { id: 5, nome: "Lamborghini Revuelto", modelo: "Revuelto", marca: "Lamborghini", preco: "R$ 8.000.000" }
    ]

    return (
        <div>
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