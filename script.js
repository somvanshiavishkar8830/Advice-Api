async function advice(){
    let call = await fetch("https://api.adviceslip.com/advice")
    console.log(call)
    let data=await call.json()
    let advice=data.slip.advice
  console.log("hiii",data)
    let div=document.getElementById("advice")
   advice.inhertext=advice
   div.append(advice)
   advice.inhertext="   "
   div.style.color="white"
}


async function advice() {
    let call = await fetch("https://api.adviceslip.com/advice");
    
    let data = await call.json();
  
    let adviceText = data.slip.advice;
    console.log("hiii",data)
    let div = document.getElementById("advice");
    div.textContent = adviceText; 
    
}