
var input=document.getElementById('todo-input');
var addbtn=document.getElementById('add-todo');
var table=document.getElementById('todo-list');
todos=[]
window.onload=()=>{
   todos=JSON.parse(localStorage.getItem('todos')) || []
   todos.forEach(todo =>  addtodo(todo))
} 
addbtn.addEventListener('click',function(){
   todos.push(input.value)
   localStorage.setItem('todos',JSON.stringify(todos));
 
   addtodo(input.value)
   input.value='';
});
function addtodo(todo){
   
   var tr=document.createElement('tr');
   tr.innerHTML= `
     <td class="todo-text"> ${todo}</td>
     <td><button  onclick="update(event)" class="updatebtn btn btn-secondary ms-3">update</button></td>
    
     <td><button onclick="remove(event)" class="deletebtn btn btn-danger ms-5">delete</button></td>`;
   table.appendChild(tr);

   
 
//    $(tr).find('.readbtn').click(function(){
//       $(tr).find('.todo-text').css("color","green");
//        $(tr).find('.readbtn').hide();
//        $(tr).find('.unreadbtn').show();
//    });
   
//     $(tr).find('.unreadbtn').click(function(){
//       $(tr).find('.todo-text').css("color","black");
//       $(tr).find('.unreadbtn').hide();
//       $(tr).find('.readbtn').show();
//    });
   
//    $(tr).find('.deletebtn').click(function(){
//       $(tr).remove();
//    });
}
function remove(event){
        event.target.parentElement.parentElement.remove();
}
function update(event){
    var todotext=event.target.parentElement.parentElement.querySelector(".todo-text");
    var newtext=prompt("Edit your todo:",todotext.innerText);
    if (newtext !== null && newtext.trim() !== "") {
        todotext.innerText = newtext;
    }
    else{
        alert("Enter valid todo")
    }
}


//  <td><button class="readbtn btn btn-success ms-3">mark as read</button>
//     <button  class="unreadbtn btn btn-warning ms-3" style="display:none;" >Mark as Unread</button>
//     </td>