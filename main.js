let addInput = document.querySelector(".form input:nth-child(1)");
let addBtn = document.querySelector(".form button:nth-child(2)");
let searchInput = document.querySelector(".form input:nth-child(3)");
let deleteAllBtn = document.querySelector(".form button:nth-child(4)");
let tasksDiv = document.querySelector(".tasks");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let completedTasks = JSON.parse(localStorage.getItem("completed")) || [];
let deletedTasks = JSON.parse(localStorage.getItem("deleted")) || [];

function showTasks() {
    tasksDiv.innerHTML = "";

    tasks.forEach((task, index) => {
        let div = document.createElement("div");
        div.className = "task";

        div.innerHTML = `
            <div class="textBox">
                <p>${task.text}</p>
                <span class="date">${task.date}</span>
            </div>

            <div class="icons">
                <span class="check">✔</span>
                <span class="delete">✖</span>
            </div>
        `;

        div.querySelector(".check").onclick = () => {
            completedTasks.push(task);
            localStorage.setItem("completed", JSON.stringify(completedTasks));

            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        };

        div.querySelector(".delete").onclick = () => {
            deletedTasks.push(task);
            localStorage.setItem("deleted", JSON.stringify(deletedTasks));

            tasks.splice(index, 1);
            localStorage.setItem("tasks", JSON.stringify(tasks));
            showTasks();
        };

        tasksDiv.appendChild(div);
    });
}

showTasks();


addBtn.onclick = function () {
    if (addInput.value.trim() === "") return;

    let today = new Date();
    let d = today.getDate();
    let m = today.getMonth() + 1;
    let y = today.getFullYear();

    let taskObj = {
        text: addInput.value.trim(),
        date: `${d}-${m}-${y}`
    };

    tasks.push(taskObj);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    addInput.value = "";
    showTasks();
};

searchInput.oninput = function () {
    let value = searchInput.value.toLowerCase();
    let allTasks = document.querySelectorAll(".task");

    allTasks.forEach(t => {
        let text = t.querySelector("p").textContent.toLowerCase();
        t.style.display = text.includes(value) ? "flex" : "none";
    });
};

deleteAllBtn.onclick = () => {
    let confirmBox = confirm("Do you want to delete all tasks?");
    if (confirmBox) {
        tasks = [];
        localStorage.setItem("tasks", JSON.stringify(tasks));
        showTasks();
    }
};


let popup = document.getElementById("Congratulations");
let overlay = document.getElementById("overlay");
let popupBtn = document.querySelector("#Congratulations button");

document.addEventListener("click", function (e) {
    if (e.target.classList.contains("check")) {
        overlay.style.display = "block";
        popup.style.display = "block";

        popup.style.animation = "popupOpen 0.4s forwards";
        overlay.style.animation = "fadeIn 0.3s forwards";
    }
});

popupBtn.onclick = function () {
    popup.style.animation = "popupClose 0.3s forwards";
    overlay.style.animation = "fadeOut 0.3s forwards";

    setTimeout(() => {
        popup.style.display = "none";
        overlay.style.display = "none";
    }, 300);
};
