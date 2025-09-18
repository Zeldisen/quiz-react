import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Welcome from './components/Welcome'
import Result from './components/Result'
import Game from './components/Game'

function App() {

  const WELCOME = 'welcome' , GAME = 'game', RESULT = 'result';
  const [currentScreen, setCurrentScreen] = useState(WELCOME);
  const [score, setScore] = useState(0);

  let content = null;

  const restartQuiz = () => {
    setScore(0);
    setCurrentScreen(WELCOME);
  }

switch(currentScreen){
  case GAME : 
  content = <Game answeredCorrectly={() => setScore(score +1)} showResult={() => setCurrentScreen(RESULT)}/>;
  break;
  case RESULT : 
  content = <Result restartQuiz={restartQuiz} score={score}/>;
  break;
  default :
    content = <Welcome nextScreen={()=> setCurrentScreen(GAME)}/>;

}

  return (
    <>
    {content}
    </>
  )
}

export default App
