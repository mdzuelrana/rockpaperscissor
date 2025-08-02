const btnk=document.querySelectorAll("button");
const rsk=document.getElementById("rs");
const cscorek=document.getElementById("cscore");
const uscorek=document.getElementById("uscore");
let cs=0;
let us=0;
btnk.forEach((button) =>{
    button.addEventListener("click", ()=>{
        const rst=plays(button.id,cplay());
        rsk.textContent=rst;
    })
})

function cplay(){
    const ch=["rock","paper","scissor"];
    const p=Math.floor(Math.random()*ch.length);
    return ch[p];

}
function plays(usc,csc){
    if(usc===csc){
        return "Its a tie!";
    }
    else if((usc==="rock" && csc==="scissor") || (usc==="paper" && csc==="rock") || (usc==="scissor" && csc==="rock")){
        us++;
        uscorek.textContent=us;

        return "You win! "+usc+" beats "+csc;
    }
    else{
        cs++;
        cscorek.textContent=cs;
        return "Computer win! "+csc+" beats "+usc;
    }
}