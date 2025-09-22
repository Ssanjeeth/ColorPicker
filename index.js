var colorButtons = document.querySelectorAll(".button");

for(var i = 0; i < colorButtons.length; i++){
    colorButtons[i].addEventListener("click", function(){
    var currentKey = this.innerHTML;
    backgroundColor(currentKey);
    
})
}

document.addEventListener("keydown", function(event){
    var key = event.key;
    switch(key){
        case "r":
            document.body.style.backgroundColor = "#ED3F27"
            document.querySelector("h1").innerHTML = "Red";
            document.querySelector("h1").classList.add("textcolor"); 
            
        break;
        case "y":
            document.body.style.backgroundColor = "#FFD93D"
            document.querySelector("h1").innerHTML = "Yellow";
            document.querySelector("h1").classList.add("textcolor"); 
        break;          
        case "o":
            document.body.style.backgroundColor = "#F4991A"
            document.querySelector("h1").innerHTML = "Orange";
            document.querySelector("h1").classList.add("textcolor"); 
        break;          
        case "p":
            document.body.style.backgroundColor = "#FDAAAA"
            document.querySelector("h1").innerHTML = "Pink";
            document.querySelector("h1").classList.add("textcolor"); 
        break;  
        case "v":
            document.body.style.backgroundColor = "#8D5F8C"
            document.querySelector("h1").innerHTML = "Purple";
            document.querySelector("h1").classList.add("textcolor"); 
        break;  
        case "g":
            document.body.style.backgroundColor = "#59AC77"
            document.querySelector("h1").innerHTML = "Green";
            document.querySelector("h1").classList.add("textcolor"); 
        break;  
        case "b":
            document.body.style.backgroundColor = "#B87C4C"
            document.querySelector("h1").innerHTML = "Brown";
            document.querySelector("h1").classList.add("textcolor"); 
        break;  

        default:
            console.log(key);
    }
    
});


function backgroundColor(color){
  switch(color){
        case "Red":
            document.body.style.backgroundColor = "#ED3F27"
            document.querySelector("h1").innerHTML = color;
            document.querySelector("h1").classList.add("textcolor"); 
        break;
        case "Yellow":
            document.body.style.backgroundColor = "#FFD93D"
            document.querySelector("h1").innerHTML = color;
            document.querySelector("h1").classList.add("textcolor"); 
        break;          
        case "Orange":
            document.body.style.backgroundColor = "#F4991A"
            document.querySelector("h1").innerHTML = color;
            document.querySelector("h1").classList.add("textcolor"); 
        break;          
        case "Pink":
            document.body.style.backgroundColor = "#FDAAAA"
            document.querySelector("h1").innerHTML = color;
            document.querySelector("h1").classList.add("textcolor"); 
        break;  
        case "Purple":
            document.body.style.backgroundColor = "#8D5F8C"
            document.querySelector("h1").innerHTML = color;
            document.querySelector("h1").classList.add("textcolor"); 
        break;  
        case "Green":
            document.body.style.backgroundColor = "#59AC77"
            document.querySelector("h1").innerHTML = color;
            document.querySelector("h1").classList.add("textcolor"); 
        break;  
        case "Brown":
            document.body.style.backgroundColor = "#B87C4C"
            document.querySelector("h1").innerHTML = color;
            document.querySelector("h1").classList.add("textcolor"); 
        break;  

        default:
            console.log(color);
    }
}

document.querySelector(".homebutton").addEventListener("click", function(){
            document.body.style.backgroundColor = "white"
            document.querySelector("h1").innerHTML = "Pick a Color";
            document.querySelector("h1").classList.remove("textcolor");     
})
document.addEventListener("keydown", function(event){
    if(event.key === "h"){
            document.body.style.backgroundColor = "white"
            document.querySelector("h1").innerHTML = "Pick a Color";
            document.querySelector("h1").classList.remove("textcolor");   
    }
  
});