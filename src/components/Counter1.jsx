import {useState} from 'react'

const Counter1 = () => {
 const [count, setCount] = useState(1);
  return (
    <div>
      <p>Você clicou {count} vezes</p>
      <p> <button onClick={() => setCount(count - 1)}>Clique aqui</button></p>
    </div>
  )
}

export default Counter1
