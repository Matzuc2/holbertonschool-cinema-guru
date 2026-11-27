export default function SelectInput({label, options, className, value, setValue}){
    function handleSelect(event){
        setValue(event.targt.value)
    }
    
    return(
        <>
            <label>{label}</label>
            <select value={value}className={className} onChange={handleSelect}> //takes event arg by default
                {
                    options.map((option) => {
                        return <option>{option}</option>   
                    
                    })
                }
            </select>
        </>
    )
}