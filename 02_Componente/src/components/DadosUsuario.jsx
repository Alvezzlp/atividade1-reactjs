const DadosUsuario = ({
    nome = "Victor", 
    sobrenome = "Silva", 
    email = "victorsilva@email.com", 
    sexo = "Masculino", 
    idade = 17 
}) => {
    return (
        <div>
            <p><strong>Nome:</strong> {nome}</p>
            <p><strong>Sobrenome:</strong> {sobrenome}</p>
            <p><strong>E-mail:</strong> {email}</p>
            <p><strong>Sexo:</strong> {sexo}</p>
            <p><strong>Idade:</strong> {idade} anos</p>
        </div>
    )
}

export default DadosUsuario