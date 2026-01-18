'use strict';
const tbody = document.querySelector('tbody');
const btn = document.querySelector('#btn');

document.addEventListener('DOMContentLoaded', function () { desc(todos) })
const form = document.querySelector('form');
const todos = JSON.parse(localStorage.getItem('todos')) || [];

btn.addEventListener('click', function (e) {
  e.preventDefault();
  const description = document.querySelector('#description').value;
  if (!description) {
    alert("Please enter value");
    return
  }
  saveTodos(description)
  desc(todos);
  form.reset()

})

function desc(items) {
  tbody.innerHTML = "";
  items.forEach((item, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
        <td >${index + 1}</td>
        <td >${item}</td>
        <td class="text-right" >Date</td>
        <td class="text-right">
        <button  data-index="${index}" class="  edit cursor-pointer hover:opacity-[0.8] text-[#16a34a] border-b px-2 py-1 border-b-[#ccc]  rounded-sm text-xl "><ion-icon name="create"></ion-icon></script>
        <script nomodule src="https://unpkg.com/ionicons@7.1.0/dist/ionicons/ionicons.js"></script></button>
        <button class=" text-[#dc2626]  cursor-pointer hover:opacity-[0.8]  border-b px-2 py-1 border-b-[#ccc] rounded-sm "><ion-icon name="trash-outline"></ion-icon></button>
        </td>
        
      `
    tbody.appendChild(row);

  })

}


function saveTodos(todo) {
  todos.push(todo);
  localStorage.setItem('todos', JSON.stringify(todos))
}


