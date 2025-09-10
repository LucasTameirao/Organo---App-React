
import "./Botao.css"
const Botao = (props) => {
    return(
        <input type="submit" className="botao" value={props.text}></input>
    )
}

export default Botao;