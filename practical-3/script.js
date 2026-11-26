
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    // Create checkbox
    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    // Create task text
    let span = document.createElement("span");
    span.className = "task-text";
    span.textContent = task;

    checkbox.addEventListener("change", function() {
        span.classList.toggle("completed", checkbox.checked);
    });

    // Delete button
    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.className = "delete";

    deleteBtn.onclick = function() {
        li.remove();
    };

    // Move Up button
    let upBtn = document.createElement("button");
    upBtn.textContent = "↑";
    upBtn.className = "move";

    upBtn.onclick = function() {
        if (li.previousElementSibling) {
            li.parentNode.insertBefore(
                li, li.previousElementSibling
            );
        }
    };

    // Move Down button
    let downBtn = document.createElement("button");
    downBtn.textContent = "↓";
    downBtn.className = "move";

    downBtn.onclick = function() {
        if (li.nextElementSibling) {
            li.parentNode.insertBefore(
                li.nextElementSibling, li
            );
        }
    };

    // Add all elements to list
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(upBtn);
    li.appendChild(downBtn);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";
}
