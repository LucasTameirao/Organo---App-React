import Botao from "../Botao/Botao";
import InputText from "../InputText/InputText";
import "./Formulario.css"

const Form = (props) => {
    return(
        <section className="formulario">
            <form>
                <h2>{props.mensagem}</h2>
                <InputText name="Nome" placeholder="Insira seu nome :)"/>
                <InputText name="Cargo" placeholder="Insira seu cargo :)"/>
                <InputText name="Imagem" placeholder="Insira o caminho da imagem :)"/>
                <InputText name="Time"/>
                <Botao text="Criar Card"/>
            </form>
        </section>
    );
}

export default Form;