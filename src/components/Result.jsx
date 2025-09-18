

const Result =({restartQuiz, score}) => {
    return(
        <>
        <section>
            <h3>Result</h3>
            <p>You got {score} Points</p>
            <button onClick= {restartQuiz.nextScreen}>Restart!</button>
        </section>
        </>
    )
}
export default Result