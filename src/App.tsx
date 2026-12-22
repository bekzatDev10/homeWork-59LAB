import './App.css'
import {type FormEvent, useEffect, useState} from "react";
import {Button, Col, Container, Row} from "react-bootstrap";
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

                if( data.length > 0){
                    setMessagesAPI((prev) => [...prev, ...data])
                }
            }
        },3000)

        return () => clearInterval(interval3Sec);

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
        setAuthor("")

    }

  return (
 <>
     <Container>
         <form onSubmit={sendMessage}>
             <input
                 className="form-control"
                 placeholder="Имя"
                 value={author}
                 onChange={(e) => setAuthor(e.target.value)}
             />
             <input
                 className="form-control"
                 placeholder="Сообщение"
                 value={message}
                 onChange={(e) => setMessage(e.target.value)}
             />
             <Button type="submit">Отправить</Button>
         </form>

         <Row>
             {messagesAPI.map((m) => (
                 <Col
                     md={6}
                      key={m._id}>

                     <div
                         className="border p-2 mb-2">
                         <b>{m.author}</b>
                         <p>{m.message}</p>
                         <span>{new Date(m.datetime).toLocaleString()}</span>
                     </div>
                 </Col>
             ))}
         </Row>
     </Container>
 </>
  )
}

export default App
