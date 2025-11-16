 
function addtask() {
    const newtask = document.createElement('li');
    const tasklist = document.getElementById('tasklist');
    tasklist.appendChild(newtask);
    newtask.textContent = document.getElementById('inputtask').value;
    document.getElementById('inputtask').value = "";
    deletetask(newtask);
}
function deletetask(newtask) {
    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = "delete";
    newtask.appendChild(deleteBtn);
    deleteBtn.onclick = function() {
        newtask.remove();
    };
}