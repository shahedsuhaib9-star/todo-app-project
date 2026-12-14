function renderTasks() {
    const filtered = getFilteredTasks();
    taskList.innerHTML = "";
  
    if (tasks.length === 0) {
      emptyState.style.display = "block";
      emptyState.querySelector("p").textContent = "لا توجد مهام بعد. أضف مهمة من الأعلى!";
    } else if (filtered.length === 0) {
      emptyState.style.display = "block";
      emptyState.querySelector("p").textContent = "لا توجد مهام مطابقة للتصفية الحالية.";
    } else {
      emptyState.style.display = "none";
    }
  
    filtered.forEach((task) => {
      const li = document.createElement("li");
      li.className = task.completed ? "task-item completed" : "task-item";
  
      const leftDiv = document.createElement("div");
      leftDiv.className = "task-left";
  
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.className = "task-checkbox";
      checkbox.checked = task.completed;
      checkbox.setAttribute("aria-label", "تحديد المهمة " + task.text);
      checkbox.addEventListener("change", () => toggleTask(task.id));
  
      const span = document.createElement("span");
      span.className = "task-text";
      span.textContent = task.text;
  
      leftDiv.appendChild(checkbox);
      leftDiv.appendChild(span);
  
      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "btn-delete-item";
      deleteBtn.textContent = "حذف";
      deleteBtn.addEventListener("click", () => deleteTask(task.id));
  
      li.appendChild(leftDiv);
      li.appendChild(deleteBtn);
      taskList.appendChild(li);
    });
  
    const activeCount = tasks.filter((task) => !task.completed).length;
    remainingCount.textContent = "المهام المتبقية: " + activeCount;
  }
  
  function addTask(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
  
    tasks.unshift({
      id: Date.now().toString(),
      text: trimmed,
      completed: false
    });
  
    saveTasks();
    renderTasks();
  }
  
  function toggleTask(id) {
    tasks = tasks.map((task) => {
      if (task.id === id) {
        return {
          id: task.id,
          text: task.text,
          completed: !task.completed
        };
      }
      return task;
    });
    saveTasks();
    renderTasks();
  }
  
  function deleteTask(id) {
    tasks = tasks.filter((task) => task.id !== id);
    saveTasks();
    renderTasks();
  }
  
  function clearCompletedTasks() {
    tasks = tasks.filter((task) => !task.completed);
    saveTasks();
    renderTasks();
  }
  
  todoForm.addEventListener("submit", (event) => {
    event.preventDefault();
    addTask(taskInput.value);
    taskInput.value = "";
    taskInput.focus();
  });
  
  clearCompletedBtn.addEventListener("click", clearCompletedTasks);
  
  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.dataset.filter;
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      renderTasks();
    });
  });
  
  renderTasks();