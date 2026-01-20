import React, { useState } from 'react'
// import * as webllm from "@mlc-ai/web-llm";
import './App.css'
import './app.scss'

const App = () => {
  const [input, setInput] = useState("")
  const [messages,setMessages]=useState([
    {
    role:'system',
    content:'How can i help you ?? '
    },
    {
    role:'user',
    content:'How are you ?? '
    },
    {
    role:'tool',
    content:'I am fine what about you '
    },
])

const [engine]=useState(null);

async function sendMessageToLlm(){

    const tempMessage=[...messages];
    tempMessage.push({
      role:'user',
      content:input,
    })
    setMessages(tempMessage);
    setInput("")

    engine.chat.completions.create({
      messages:tempMessage,
    }).then((reply)=>{
      const text=reply.choices[0].message.content
      const tempMessage=[...messages];
      setMessages([...tempMessage,{
         role:'assistant',
        content:text
      }])
    })
} 

// useEffect(()=>{
//   const selectedModel = "Llama-3.1-8B-Instruct-q4f32_1-MLC";
//   webllm.CreateMLCEngine(
//   selectedModel,
//   { initProgressCallback: (initProgress)=>{
//     console.log("inti Progress",initProgress)
//     }
//   },  
// ).then(engine=>{
//   setEngine(engine);
// })
// },[])

  return (
    <main>
    <section>
        <div className='conversation-area'>
          <div className='messages'>
            {
              messages.map((message,index)=>(
                <div className={`message ${message.role}`} key={index}>{message.content}</div>
              ))
            }
          </div>
        </div>
        <div className='input-area'>

          <input 
          onChange={(e)=>setInput(e.target.value)}
          value={input}
          onKeyDown={(e)=>{
            if(e.key=='Enter'){
              sendMessageToLlm();
              setInput("")
            }
          }} 
          type='text'
          placeholder='Enter your question'></input>
          <button onClick={sendMessageToLlm}>Send</button>
        </div>
    </section>
    </main>
  )
}

export default App