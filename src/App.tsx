import './App.css'
import {type FormEvent, useEffect, useState} from "react";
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


    useEffect(() => {

        if (messagesAPI.length === 0) return;

        const lastDate = messagesAPI[messagesAPI.length - 1].datetime

        const interval3Sec = setInterval( async () => {
            const response = await fetch(`${url}?datetime=${lastDate}`)
            if ( response.ok ) {
                const data:Chat[] = await response.json();

                if(data.length > 0){
                    setMessagesAPI((prev) => [...prev, ...data])
                }
            }
        },3000)

        return () => clearInterval(interval3Sec)
    }, [messagesAPI]);

    const sendMessage = async (e:FormEvent) => {
       e.preventDefault();

        if (!author.trim() || !message.trim()) {
            alert('Заполни имя и сообщение!!!!')
            return;
        }

       const data =  new URLSearchParams();
        data.set('author', author)
        data.set('message', message)


        await fetch(url, {
            method: 'POST',
            body: data,
        })
        setMessage("")

    }

  return (
 <>
     <form onSubmit={ sendMessage }>
         <input
             required
             placeholder="Имя"
             value={author}
             onChange={(e) => setAuthor(e.target.value)}
         />
         <input
             required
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
