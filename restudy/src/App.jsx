const Hello = (props) => {
  console.log(props);
  return (
    <div>
      <p>Hello Greetings!My name is {props.name} and my age is {props.age}</p>
    </div>
  )
}

const App = () => {
  const name = "React";
  const age = 20;

  return (
    <div>
      <h1>Hello, World!</h1>  
      <Hello name = 'Maya' age={23 + 45} />
      <Hello name = {name} age={age}/>
    </div>
  );
}

export default App;