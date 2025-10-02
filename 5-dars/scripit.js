 let tasks = [];
    let editIndex = null;

    function addTask() {
      const input = document.getElementById("taskInput");
      const value = input.value.trim();
      if (value === "") return alert("Vazifa bo'sh bo'lishi mumkin emas!");

      if (editIndex !== null) {
        // update
        tasks[editIndex].text = value;
        editIndex = null;
      } else {
        // create
        tasks.push({ text: value, done: false });
      }
      input.value = "";
      render();
    }

    function render() {
      const list = document.getElementById("taskList");
      const emptyMsg = document.getElementById("emptyMsg");
      list.innerHTML = "";

      if (tasks.length === 0) {
        emptyMsg.style.display = "block";
        return;
      } else {
        emptyMsg.style.display = "none";
      }

      tasks.forEach((task, i) => {
        const li = document.createElement("li");

        const left = document.createElement("div");
        left.className = "left";
        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.onchange = () => toggleDone(i);

        const span = document.createElement("span");
        span.textContent = task.text;
        if (task.done) span.style.textDecoration = "line-through";

        left.appendChild(checkbox);
        left.appendChild(span);

        const right = document.createElement("div");
        const editBtn = document.createElement("button");
        editBtn.textContent = "Tahrir";
        editBtn.className = "btn btn-edit";
        editBtn.onclick = () => editTask(i);

        const delBtn = document.createElement("button");
        delBtn.textContent = "O'chir";
        delBtn.className = "btn btn-delete";
        delBtn.onclick = () => deleteTask(i);

        right.appendChild(editBtn);
        right.appendChild(delBtn);

        li.appendChild(left);
        li.appendChild(right);

        list.appendChild(li);
      });
    }

    function toggleDone(i) {
      tasks[i].done = !tasks[i].done;
      render();
    }

    function editTask(i) {
      document.getElementById("taskInput").value = tasks[i].text;
      editIndex = i;
    }

    function deleteTask(i) {
      tasks.splice(i, 1);
      render();
    }

    render();