const input = document.getElementById("taskinput");
const addBtn = document.getElementsByClassName("addbtn");
const tasklist = document.getElementById("tasklist");
// console.log("Js connected");
// console.log(addBtn);
// const li = document.createElement("li");
if(input.value === ""){
    alert("Please enter Your Task");
}

addBtn[0].addEventListener("click",function(){
    if(input.vale === ""){
    alert("Please enter Your Task");
}

    console.log(input.value);
    const li = document.createElement("li");
    li.innerText = input.value;
tasklist.appendChild(li);
input.value ="";

const deletebtn = document.createElement("button");
deletebtn.innerText = "Delete";
li.appendChild(deletebtn);
deletebtn.addEventListener("click",function(){
    li.remove();
});
input.value = "";

});



