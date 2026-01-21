class Item {
    constructor(title) {
        this.id = crypto.randomUUID();
        this.title = title
    }
}

function editLogic() {
    document.querySelector(".overlay").computedStyleMap.display = "flex"
}

const searchInput = document.getElementById("searchInput");

const debouncedSearch = debounce((e) => {
    render(e.target.value);
}, 300);

searchInput.addEventListener("input", debouncedSearch);

function debounce(fn, delay) {
    let timer;
    return function (...args) {
        clearTimeout(timer);
        timer = setTimeout(() => {
            fn.apply(this, args);
        }, delay);
    };
}

const ul = document.getElementById("list")
ul.addEventListener("click", (e) => {
    if (e.target.classList.contains("delete")) {
        let closestElement = e.target.closest("li")
        let completedList = JSON.parse(localStorage.getItem("completedList")) || []
        let pendingList = JSON.parse(localStorage.getItem("pendingList")) || []

        completedList = completedList.filter(item => item.id != closestElement.dataset.id)
        pendingList = pendingList.filter(item => item.id != closestElement.dataset.id)

        localStorage.setItem("completedList", JSON.stringify(completedList))
        localStorage.setItem("pendingList", JSON.stringify(pendingList))
        closestElement.remove();
    }

    if (e.target.classList.contains("edit")) {
        const li = e.target.closest("li");
        editingTodoId = li.dataset.id;

        const pendingList = JSON.parse(localStorage.getItem("pendingList")) || [];
        const completedList = JSON.parse(localStorage.getItem("completedList")) || [];

        const todo = pendingList.find(item => item.id === editingTodoId) ||
            completedList.find(item => item.id === editingTodoId);

        document.getElementById("editInput").value = todo.title;
        document.querySelector(".overlay").style.display = "flex";
    }
})

ul.addEventListener("change", (e) => {
    let pendingList = JSON.parse(localStorage.getItem("pendingList")) || []
    let completedList = JSON.parse(localStorage.getItem("completedList")) || []
    let todo = null
    if (e.target.checked == false) {
        completedList.forEach(element => {
            if (element.id == e.target.id) {
                todo = element;
                element.completed = false
                pendingList.push(todo)
            }
        });
        completedList = completedList.filter(item => item != todo)
    }
    else {
        pendingList.forEach(element => {
            if (element.id == e.target.id) {
                todo = element;
                element.completed = false
                completedList.push(todo)
            }
        });
        pendingList = pendingList.filter(item => item != todo)
    }
    localStorage.setItem("pendingList", JSON.stringify(pendingList))
    localStorage.setItem("completedList", JSON.stringify(completedList))
    render();
})

document.getElementById("filter").addEventListener("change", () => render())

document.getElementById("add-todo-input").addEventListener("keydown", (e) => {
    if (e.key == "Enter") {
        addAction();
    }
})

function addPendingItem(element) {
    let parent = document.getElementById('list');
    let child = document.createElement("li");

    child.dataset.id = element.id
    child.innerHTML = `<input type="checkbox" id="${element.id}">
    <label for=${element.id}>${element.title}</label>
    <button class="edit">Edit</button> <button class="delete">delete</button>`
    parent.prepend(child);
}

function addCompletedItem(element) {
    let parent = document.getElementById('list');
    let child = document.createElement("li");

    child.dataset.id = element.id
    child.innerHTML = `<input type="checkbox" id="${element.id}" checked>
    <label for=${element.id}><s>${element.title}</s></label>
    <button class="edit">Edit</button><button class="delete">delete</button>`
    parent.prepend(child);
}

function render(searchText = "") {
    let filter = document.getElementById("filter").value;

    if (list.length == 0) {
        return 0;
    }
    let parent = document.getElementById('list');
    parent.innerHTML = ''

    if (filter == "all" || filter == "completed") {
        let completedlist = JSON.parse(localStorage.getItem("completedList")) || []
        completedlist.filter(item => item.title.toLowerCase().includes(searchText.toLowerCase()))
            .forEach(element => {
                addCompletedItem(element)
            });
    }
    if (filter == "all" || filter == "pending") {
        let pending = JSON.parse(localStorage.getItem("pendingList")) || []
        pending.filter(item => item.title.toLowerCase().includes(searchText.toLowerCase()))
            .forEach(element => {
                addPendingItem(element)
            });
    }
}
function cancelLogic() {
    document.querySelector(".overlay").style.display = "none";
}

function saveLogic() {
    const newTitle = document.getElementById("editInput").value.trim();

    if (newTitle.length === 0) {
        alert("Title cannot be empty");
        return;
    }

    let pendingList = JSON.parse(localStorage.getItem("pendingList")) || [];
    let completedList = JSON.parse(localStorage.getItem("completedList")) || [];

    pendingList.forEach(item => {
        if (item.id === editingTodoId) {
            item.title = newTitle;
        }
    });

    completedList.forEach(item => {
        if (item.id === editingTodoId) {
            item.title = newTitle;
        }
    });

    localStorage.setItem("pendingList", JSON.stringify(pendingList));
    localStorage.setItem("completedList", JSON.stringify(completedList));

    editingTodoId = null;
    document.querySelector(".overlay").style.display = "none";
    render();
}

function addAction() {
    let title = document.getElementById("add-todo-input").value;
    document.getElementById("add-todo-input").value = ""
    if (title.length == 0) {
        window.alert("Field must not be empty")
        return 0;
    }
    console.log(title)
    let newItem = new Item(title);
    console.log(newItem);
    let todoList = JSON.parse(localStorage.getItem("pendingList")) || []

    todoList.push(newItem);
    localStorage.setItem("pendingList", JSON.stringify(todoList))
    addPendingItem(newItem);
}

render();
