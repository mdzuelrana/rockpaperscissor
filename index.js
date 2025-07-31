const btnk=document.getElementById("btn");
const birtk=document.getElementById("birt");
const sak=document.getElementById("sa");
function calAge(){
    const bval=birtk.value;
    if(bval===""){
        alert("Please Enter Your Birthdate");
    }
    else{
        const age=cAge(bval);
        sak.innerText=`Your age is ${age} ${age>1 ? "years":"year"} old`;
    }
}
function cAge(bval){
    const pd=new Date(bval);
    const cd=new Date();
    let age=cd.getFullYear()-pd.getFullYear();
    const m=cd.getMonth()-pd.getMonth();
    if(m<0 || (m===0 && cd.getDate()<pd.getDate())){
        age--;
    }
    return age;
}
btnk.addEventListener("click",calAge);