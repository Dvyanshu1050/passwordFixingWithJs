let input= document.getElementById("input")
let toggle=document.querySelector("#toggle")

toggle.addEventListener("click",()=>{
    if (type=="password") {
        input.setAttribute("type","text")
    }else{
 input.setAttribute("text","password")
    }

    
   
})


















