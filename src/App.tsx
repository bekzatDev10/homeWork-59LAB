import './App.css'
import { useEffect, useState } from "react";
import type { Chat } from "./interfaces.ts";

const url = 'http://146.185.154.90:8000/messages'

const  App = () => {

   const [messagesAPI,setMessagesAPI] = useState<Chat[]>([])
    const [author, setAuthor] = useState("")
    const [message, setMessage] = useState("")

    useEffect(()=>{
        const getMessages =  async () => {
            const response = await fetch(url)

            if ( response.ok ) {
            const data:Chat[] = await response.json();
                setMessagesAPI(data)

            }
        }
            void getMessages();
    },[])

  return (
 <>
     <form>
         <input
             placeholder="Имя"
             value={author}
             onChange={(e) => setAuthor(e.target.value)}
         />
         <input
             placeholder="Сообщение"
             value={message}
             onChange={(e) => setMessage(e.target.value)}
         />
         <button type="submit">Отправить</button>
     </form>

     { messagesAPI.map((m) => (
         <div
             key={m._id}>
             <p>{m.author}</p>
             <p>{m.message}</p>
             <span>{m.datetime}
             </span>
         </div>
     ))}
 </>
  )
}

export default App
