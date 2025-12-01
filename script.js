let plusBtn=document.querySelector(".plus-btn");
let addBtn=document.querySelector(".add-btn");
let inputDiv=document.querySelector(".input-div");
let input=document.querySelector("input")
let toDoList=document.querySelector(".to-do-list");
let sortImgs=document.querySelector(".sort-images")
let xImgs=document.querySelector(".x-images")
let sortImg=document.querySelector(".sort-img")



addBtn.addEventListener("click",()=>{
    if(input.value!==""){
    let toDoItem=document.createElement("li")
    toDoItem.classList.add("todo-item")
    toDoItem.innerHTML=`
    <span>${input.value}</span>
    <img class="itemX-btn" src="photo/Group 77.svg" alt="">`
    toDoList.appendChild(toDoItem);
    inputDiv.style.display="none"
    sortImgs.classList.add("sort-bottom");
    toDoList.style.display="block"
    sortImgs.classList.add("move");
    input.value="";


    let xBtn=toDoItem.querySelector(".itemX-btn");
    xBtn.addEventListener("mouseenter",()=>{
        xBtn.src="photo/Group 70.svg";
});

    xBtn.addEventListener("mouseleave",()=>{
        xBtn.src="photo/Group 77.svg";
});
    xBtn.addEventListener("click",()=>{
        toDoItem.remove();
        if(toDoList.children.length==0){
            toDoList.style.display="none";
            inputDiv.style.display="flex"; 
            sortImgs.classList.remove("move");
            sortImgs.classList.remove("sort-bottom");
        }
    });
} 
});


plusBtn.addEventListener("click",()=>{
    inputDiv.style.display="flex"
    sortImgs.classList.remove("sort-bottom");
    sortImgs.classList.remove("move");
});

xImgs.addEventListener("click",()=>{
    input.value="";
    input.focus();
});   

sortImgs.addEventListener("click",()=>{
    sortImgs.classList.toggle("reverse")
    let reverse=sortImgs.classList.contains("reverse")
    let arrayItems=Array.from(toDoList.children)
    arrayItems.sort((a,b)=>{
        let itema=a.querySelector("span").innerText.toLowerCase()
        let itemb=b.querySelector("span").innerText.toLowerCase()
        if(itema<itemb) return reverse? -1:1
        else if(itema>itemb) return reverse? 1:-1
        return 0;
    });
    toDoList.innerHTML=""
    arrayItems.forEach(item=>{
        toDoList.appendChild(item); 
    });

});








