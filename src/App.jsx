import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Welcome from './components/Welcome'
import Bomdia from './components/Bomdia'
import Pai from './components/Pai'
import Descricao from './components/Descricao'
import Cachorro from './components/Cachorro'
import Counter from './components/Counter'
import Counter1 from './components/Counter1'
import UserInfoForm from './components/UserInfoForm'





function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Welcome></Welcome>
     <Bomdia></Bomdia>
     <Pai></Pai>
     <Descricao nome="Joao" idade={27}/>
     <Cachorro nome="Bond" raca="Buldog"/>
     <Counter></Counter>
     <Counter1></Counter1>
     <UserInfoForm></UserInfoForm>
    
    </>
  )
   
}



export default App
