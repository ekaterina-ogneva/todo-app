// === Найдём элементы на странице ===
const taskForm = document.getElementById('task-form');
const taskInput = document.getElementById('task-input');
const taskList = document.getElementById('task-list');

// === 1. Загружаем сохранённые задачи при старте ===
document.addEventListener('DOMContentLoaded', loadTasks);

// === 2. Функция добавления задачи ===
function addTask(text, completed = false) {
  if (text.trim() === '') return;

  const taskItem = document.createElement('li');
  taskItem.className = 'task-item';
  if (completed) {
    taskItem.classList.add('completed-task');
  }

  // Чекбокс
  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = completed;
  checkbox.addEventListener('change', function () {
    taskItem.classList.toggle('completed-task', checkbox.checked);
    taskText.classList.toggle('completed', checkbox.checked);
    saveTasks(); // Сохраняем при изменении
  });

  // Текст задачи
  const taskText = document.createElement('span');
  taskText.className = 'task-text';
  if (completed) {
    taskText.classList.add('completed');
  }
  taskText.textContent = text;

  // Кнопка удаления
  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = '×';
  deleteBtn.addEventListener('click', function () {
    taskItem.remove();
    saveTasks(); // Сохраняем после удаления
  });

  taskItem.append(checkbox, taskText, deleteBtn);
  taskList.appendChild(taskItem);
}

// === 3. Обработчик отправки формы ===
taskForm.addEventListener('submit', function (e) {
  e.preventDefault();
  const text = taskInput.value.trim();
  if (text) {
    addTask(text);
    taskInput.value = '';
    saveTasks(); // Сохраняем после добавления
  }
});

// === 4. Функция сохранения задач ===
function saveTasks() {
  const tasks = [];
  document.querySelectorAll('.task-item').forEach(item => {
    const text = item.querySelector('.task-text').textContent;
    const completed = item.querySelector('input[type="checkbox"]').checked;
    tasks.push({ text, completed });
  });
  localStorage.setItem('tasks', JSON.stringify(tasks));
}

// === 5. Функция загрузки задач ===
function loadTasks() {
  const tasksJSON = localStorage.getItem('tasks');
  if (tasksJSON) {
    const tasks = JSON.parse(tasksJSON);
    tasks.forEach(task => {
      addTask(task.text, task.completed);
    });
  }
}