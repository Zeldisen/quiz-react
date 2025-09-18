const Welcome = (props) => {
 return (
    <>
    <h2>Welcome to Quiz</h2>
    <p>Är du redo?</p>
    <button onClick= {props.nextScreen}> Ja!</button>
    </>
 )
}
export default Welcome