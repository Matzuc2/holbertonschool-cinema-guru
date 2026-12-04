import './general.css'

export default function Input ({label, type, classname, value, setValue, icon, inputAttributes}){
    function handleInput(event){
        setValue(event.target.value)
    }
    return (
        <>
            <label>{label}</label>
            <input value={value} type={type} className={classname ?? 'defaultInput'} onChange={handleInput}/>
        </>
    )
}