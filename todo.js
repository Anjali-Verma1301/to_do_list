let inputbox=document.getElementById("in");
let addbtn=document.getElementById("btn");
let list=document.getElementById("list");
function addItem(){
let input_value=inputbox.value.trim();
if(input_value===""){
    alert("Invalid Input!!");
    return;
    
}


let li=document.createElement("li");
li.textContent=input_value;
li.classList.add("list-item");


let dbtn=document.createElement("button");
dbtn.textContent="Delete";
dbtn.classList.add("del-btn");

function delete_btn(){
    li.remove();
}


    let editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.onclick = function() {
  
        let newText = prompt("Edit your task:", li.textContent);
    
        if (newText !== null && newText.trim() !== "") {
            li.textContent = newText.trim();

            li.appendChild(editBtn);
            li.appendChild(dbtn);
        }
    };
dbtn.addEventListener("click",delete_btn);
// ebtn.addEventListener("click",edit);

list.appendChild(li);
li.appendChild(editBtn);
li.appendChild(dbtn);




inputbox.value="";
}
addbtn.addEventListener("click",addItem);