// مصفوفة لتخزين المهام
let tasks = [];
// عند تحميل الصفحة، نرجع المهام المخزنة من LocalStorage
    loadFromLocalStorage();
// إضافة مهمة جديدة
function addTask() {
    let input = document.getElementById("taskInput"); // نجيب حقل الإدخال

    if (input.value === "") {
    return;
}


    // نضيف المهمة للمصفوفة
    tasks.push(input.value);

    // إعادة حقل الإدخال فارغ
    input.value = "";

    // حفظ المهام في LocalStorage
    saveToLocalStorage();

    // عرض المهام على الصفحة
    renderTasks();
}

// حذف مهمة
function deleteTask(index) { 
     // حذف المهمة حسب index
    tasks.splice(index, 1);

    // تحديث LocalStorage بعد الحذف
    saveToLocalStorage();

    // إعادة عرض المهام
    renderTasks();
}

// عرض جميع المهام في الصفحة
function renderTasks() {
    let list = document.getElementById("taskList");
    list.innerHTML = ""; 

    for (let i = 0; i < tasks.length; i++) {
        list.innerHTML +=
            "<li>" +
            tasks[i] + 
            "<span onclick='deleteTask(" + i + ")'>X</span>" + // زر الحذف
            "</li>";
    }
}
// حفظ المهام في LocalStorage
function saveToLocalStorage() {
    // تحويل المصفوفة إلى نص JSON وحفظه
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

