import 'general.css'

export default function SearchBar ({ title, setTitle }) {
  function handleInput (event) {
    setTitle(event.target.value)
  }

  return (
    <input
      type="text"
      value={title}
      onChange={handleInput}
    />
  )
}