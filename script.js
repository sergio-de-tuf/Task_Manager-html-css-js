let inputBox = document.getElementById('inputBox');
let list = document.getElementById('list');

// Загрузка задач при открытии страницы
loadTasks();

inputBox.addEventListener('keyup', function (event) {
    if (event.key == 'Enter') {
        let value = this.value.trim();
        if (value !== '') {
            addItem(value);
            this.value = '';
            saveTasks();
        }
    }
})

let addItem = (taskText, isDone = false) => {
    let listItem = document.createElement('li');
    listItem.innerHTML = `${taskText}<i></i>`;

    // Если задача была выполнена, добавляем класс
    if (isDone) {
        listItem.classList.add('note');
    }

    listItem.addEventListener('click', function (e) {
        // Если клик не по крестику
        if (e.target !== listItem.querySelector('i')) {
            this.classList.toggle('note');
            saveTasks(); // Сохраняем после изменения статуса
        }
    })

    listItem.querySelector('i').addEventListener('click', function (e) {
        e.stopPropagation();
        listItem.remove();
        saveTasks(); // Сохраняем после удаления
    })

    list.appendChild(listItem);
}

// Сохранение задач в localStorage
function saveTasks() {
    let tasks = [];
    document.querySelectorAll('.list li').forEach(li => {
        // Получаем текст задачи (без HTML-тегов)
        let text = li.childNodes[0].nodeValue.trim();
        let done = li.classList.contains('note');
        tasks.push({
            text: text,
            done: done
        });
    });
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// Загрузка задач из localStorage
function loadTasks() {
    let saved = localStorage.getItem('tasks');
    if (saved) {
        let tasks = JSON.parse(saved);
        tasks.forEach(task => {
            addItem(task.text, task.done);
        });
    }
}