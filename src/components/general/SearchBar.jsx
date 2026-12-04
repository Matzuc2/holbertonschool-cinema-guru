import './general.css'

export default function SearchBar ({ title, setTitle }) {
  function handleInput (event) {
    setTitle(event.target.value)
  }

  return (
    <input
    className='searchBar'
      type="text"
      value={title}
      placeholder="Search Movies"
      onChange={handleInput}
    />
  )
}