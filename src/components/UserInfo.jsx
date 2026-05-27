export default function UserInfo(){

        const usuario = {
            nome: "Ana",
            idade: 22,
            cidade: "São Paulo"
        };

        return(

            <div> <h2> EXERCÍCIO 1 - Objeto Simples</h2>  
                <p> Nome: {usuario.nome} </p>
                <p> Idade: {usuario.idade} </p>
                <p> Cidade: {usuario.cidade} </p>
                
                </div>
          
        );
}