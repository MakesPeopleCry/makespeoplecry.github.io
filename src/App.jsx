import Card from './components/Card'
import {FaStar, FaRegStar} from 'react-icons/fa'

const ryansMovies = [
  'The Matrix',
  'Inception',
  'Interstellar',
]

const App = () =>  {
  return  ( 

    <>
    <Card title="Ryan"> 
    <ul>
      {ryansMovies.map((movie, index) => (<li key={index}>{movie}</li>
      ))}
    </ul>
    </Card>
    <Card title="Jeff"> 
      <li>Item 1</li>
    </Card>
    <FaStar size={30} color="black" />
    <FaRegStar size={30} color="black" />
    </>
  
   )
  
}

export default App
