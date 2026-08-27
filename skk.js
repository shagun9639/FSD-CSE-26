function Book(){
    const image=React.createElement("img",
        {src:"",width:"100px",height:"100px"},null);
    const tittle=React.createElement("h2",
        {color:"red"},"title: ReactJS")
    const price=React.createElement("h2",
        // {color:"green"},"price: 465/-")
         {color:"green"},"price+/-")
    const btn=React.createElement("button",
        {color:"blue"},"AddToCart")
    const div=React.createElement("div",
        {className:"book"},[image,tittle,price,btn])
    return div;0
}
const bookdata=[
    {image: "",title:"ReactJS",price:465},
    {image: "",title:"NodeJS",price:578},
    {image: "",title:"ExpreeJS",price:963},
    {image: "",title:"ReactJS",price:465},
    {image: "",title:"NodeJS",price:578},
    {image: "",title:"ExpreeJS",price:963},


]
function App(){
    const bookstore=bookdata.map((b)=>{
        return Book(b)
    })
    const div=React.createElement("div",
        {className:"bookstore"},[...bookstore]
    )
    return div;
}
const parent=document.getElementById("root");
const root=ReactDOM.createRoot(parent);
root.render(App())