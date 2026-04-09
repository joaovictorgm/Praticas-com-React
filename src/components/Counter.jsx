
import {useState}  from 'react'

function Counter() {
    const [count, setCount] = useState(1);
  return (
    <div>
      <p>você clicou {count} vezes</p>
      <button onClick={() => setCount(count + 1)}>Clique aqui</button>
      <button onClick={() => setCount(count - 1)}>Clique aqui</button>
    </div>
  )
}

export default Counter
