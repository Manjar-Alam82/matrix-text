let p = document.querySelector('p')
let text = p.innerText
    let characters ='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz'
    let iteraction = 0
    
function randomText(){
    let str = text.split('').map((char,index)=>{
        if (index < iteraction){
            return char
        }
        return characters.split('')[ Math.floor(Math.random() * 53) ]
    }).join('')
p.innerText = str
iteraction +=0.3

 } 

setInterval(randomText,30)








