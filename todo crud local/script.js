
var input=document.getElementById('todo-input');
var addbtn=document.getElementById('add-todo');
var ultodo=document.getElementById('todo-list');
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
   
   var li=document.createElement('li');
   li.className = 'list-group-item d-flex justify-content-between ';
 
   li.innerHTML= `
     <span class="todo-text"> ${todo}</span>
     <span class="btn-group">
      <button class="updatebtn btn btn-secondary ms-3">update</button>
      <button class="readbtn btn btn-success ms-3">mark as Read</button>
      <button class="unreadbtn btn btn-warning ms-3" style="display:none;">mark as Unread</button>
      <button class="deletebtn btn btn-danger ms-3">delete</button>
     </span>`;
   ultodo.appendChild(li);

   
 
   $(li).find('.readbtn').click(function(){
      $(li).find('.todo-text').css("color","green");
       $(li).find('.readbtn').hide();
       $(li).find('.unreadbtn').show();
   });
   
    $(li).find('.unreadbtn').click(function(){
      $(li).find('.todo-text').css("color","");
      $(li).find('.unreadbtn').hide();
      $(li).find('.readbtn').show();
   });
   
   $(li).find('.deletebtn').click(function(){
      $(li).remove();
   });
}