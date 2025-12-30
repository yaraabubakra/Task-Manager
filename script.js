// مصفوفة لتخزين المهام
let tasks = [];

// عند تحميل الصفحة، نرجع المهام المخزنة
loadFromLocalStorage();

// إضافة مهمة جديدة
function addTask() {
    let input = document.getElementById("taskInput");
    let error = document.getElementById("errorMsg");

    // Validation
    if (input.value === "") {
        error.innerHTML = "Please enter a task";
        return;
    } else {
        error.innerHTML = "";
    }

    // تخزين البيانات داخل Object
    let taskObject = {
        task: input.value
    };

    // إضافة الـ Object إلى المصفوفة
    tasks.push(taskObject);

    // تفريغ حقل الإدخال
    input.value = "";

    // حفظ وعرض المهام
    saveToLocalStorage();
    renderTasks();
}

// حذف مهمة
function deleteTask(index) {
    tasks.splice(index, 1);
    saveToLocalStorage();
    renderTasks();
}

// عرض المهام على الصفحة
function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = "";

    for (let i = 0; i < tasks.length; i++) {
        list.innerHTML +=
            "<li>" +
            tasks[i].task +
            "<span onclick='deleteTask(" + i + ")'>X</span>" +
            "</li>";
    }
}

// حفظ المهام في LocalStorage
function saveToLocalStorage() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// تحميل المهام من LocalStorage
function loadFromLocalStorage() {
    let data = localStorage.getItem("tasks");

    if (data !== null) {
        tasks = JSON.parse(data);
        renderTasks();
    }
}

