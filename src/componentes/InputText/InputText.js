import "./InputText.css"

const InputText = (props) => {
    return(
        <div className="inputText">
            <label htmlFor={props.name}>{props.name}</label>
            
            <input id={props.name} placeholder={props.placeholder}></input>
        </div>
    );
}

export default InputText;