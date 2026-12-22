import './App.css'
import type {Message} from './interfaces/message';
import {useEffect, useState} from "react";

const url = 'http://146.185.154.90:8000/messages'

const  App = () => {

   const [messages,setMessages] = useState<Message[]>([])

    useEffect(()=>{
        const getMessages =  async () => {
            const response = await fetch(url)

            if (response.ok){
            const data:Message[] = await response.json();
            setMessages(data)
            }
        }
            void getMessages();
    },[])

  return (
 <>
     {messages.map((item) => (
         <div
             key={item._id}>
             <p>{item.author}</p>
             <p>{item.message}</p>
             <span>{item.datetime}
             </span>
         </div>
     ))}
 </>
  )
}

export default App
