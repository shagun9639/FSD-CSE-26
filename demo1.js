function sum(a=0, b=0) {
    return (a + b ); 
}
const add=(...num)=>{
    const sum=num.reduce((i,s)=>(i+s),0);r 
    for(let i of num){
        sum = sum + i;
    }       
    return sum;
}

export default sum;