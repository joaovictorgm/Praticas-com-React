import {useState} from 'react'

const UserInfoForm = () => {
    const [nome, setNome] = useState('');
    const [email, setEmail] = useState('');
    const handleSubmit = (event) => {
      event.preventDefault();  
      console.log(nome,email)
    }

  return (
    
        <form onSubmit={handleSubmit}>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Digite o nome"/>
             <input type="text" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Digite o email"/>
             <button type="submit">Enviar</button>
            
            </form>
        
      
  )
}

export default UserInfoForm
