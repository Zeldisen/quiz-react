import { useState } from 'react'

const Game = (props) => {
    const questions = getQuestion();

    const [currentQuestionIndex, setCurrentQuestion] = useState(0);
    const [selectedAnswer, setSelectedAnswer] = useState(null);
    

    const question = questions[currentQuestionIndex];

    const options = question.answers.map((answer, index) => (
        <p key={index}>
            <input type="radio" name="options" onClick={() => setSelectedAnswer(index)}/> {answer}
            
        </p>
        
    ));

    const handleDecided = () => {

        if(selectedAnswer === question.correct){
           props.answeredCorrectly();
        }

        if(currentQuestionIndex < questions.length -1){
            setCurrentQuestion(currentQuestionIndex +1);
        } else {
            props.showResult();
        }

    }

    return(
        <>
        <h3>{question.question}</h3>
        {options}
           <button onClick = {handleDecided}>answer</button>
           
        </>
    )
}
const getQuestion = () => {
 return[
{question: ' När är det julafton?',
    answers:['24 maj', '24 dec', '25 sep'],
    correct: 1
},
{question: ' Vad är bäst?',
    answers:['swift', 'kotlin', 'javascript'],
    correct: 2
},
{question: ' När blir det höst?',
    answers:['1 okt', 'när det regnar', 'i november'],
    correct: 0
}
 ]
}
export default Game; 