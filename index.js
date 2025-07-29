const celk=document.getElementById("cel");
const kelk=document.getElementById("kel");
const fark=document.getElementById("far");
function computeTemp(event){
    const crv = +event.target.value;
    switch(event.target.name){
        case "cel":
            kelk.value=(crv+273.32).toFixed(2);
            fark.value=(crv*1.8+32).toFixed(2);
            break;
        case "kel":
            celk.value=(crv-273.32).toFixed(2);
            fark.value=((crv-273.32)*1.8+32).toFixed(2);
            break;
        case "far":
            celk.value=((crv-32)/1.8).toFixed(2);
            kelk.value=((crv-32)/1.8+273.32).toFixed(2);
            break;
        default:
            break;
    }
}