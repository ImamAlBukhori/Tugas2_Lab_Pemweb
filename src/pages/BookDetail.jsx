import React from"react";
import{useParams,useNavigate,Link}from"react-router-dom";
export default function BookDetail({books,onDelete}){
const{id}=useParams();const nav=useNavigate();
const book=books.find(b=>b.id===id);
if(!book)return<div><h2>Not found</h2></div>;
return(<div className="card detail-card"><h2>{book.title}</h2><p>{book.author}</p>
<button className="btn danger"onClick={()=>{onDelete(id);nav("/")}}>Delete</button>
<Link to="/" className="btn">Back</Link></div>);
}