import './general.css'

export default function SelectInput({label, options, className, value, setValue}){
    function handleSelect(event){
        setValue(event.target.value)
    }
    const defaultOptions = ['option1', 'option2', 'option 3', 'blablabla']

    return (
        <>
            <label>{label}</label>
            {/* onChange passe l'event en argument à handleSelect */}
            <select value={value} className={`selectInput ${className}`} onChange={handleSelect}>
            {(options ?? defaultOptions).map((option) => (
                <option key={option} value={option}>
                {option}
                </option>
            ))}
            </select>
        </>
    )
}