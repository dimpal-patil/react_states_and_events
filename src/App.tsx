import { useState } from "react";
import { TextInput } from "./components/TextInput";
import CharacterCount from "./components/characterCounter";

function App(){
  const[text, setText]=useState('')
  const handleTextChange = (newText:string) =>{
        setText(newText);
    }
  return (
    <div className="max-w-3xl mx-auto p-6 text-center min-h-screen bg-purple-200">
      <h2 className="text-2xl font-bold mb-4 bg-green-500"> Article Writing Progress</h2>
      <TextInput onTextChange={handleTextChange} />
      <CharacterCount 
      text={text}
      minWords={25}
      maxWords={100}
      targetReadingTime={2} />
    </div>
  )
}

export default App;