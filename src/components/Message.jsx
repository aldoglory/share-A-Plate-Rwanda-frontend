export default function Message ({message}){
    if(!message) return null;
    return <p className={message.ok ? "message ok" : "message error"}>{message.text}</p>;
}