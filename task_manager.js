let form = document.querySelector("form")
let card_ui = document.querySelector("#card-ui");
let editBtn = document.querySelector(".edit")
let total_task = document.querySelector("#total-task")
let complete_task = document.querySelector("#complete-task");
let completeBtn = document.querySelector(".completetsk");
let pending_task = document.querySelector("#pending-task")
let category_type = document.querySelector("#functionality-category");
let search = document.querySelector("#search")
let clearAll = document.querySelector("#clear-all")
let darkMode = document.querySelector("#dark")
let lightMode = document.querySelector("#light")
let body = document.querySelector("body")
//let card_staus_clr=document.querySelector(".card-status")


//total_task=;
//console.log(total_task)
let taskArr = JSON.parse(localStorage.getItem("tasks")) || [];;
let updateIndex = null
const ui = () => {

    card_ui.innerHTML = "";


    let category = category_type.value.toLowerCase();
    let searchTask = search.value.toLowerCase();


    let filter = taskArr.filter((task) => {
        let matchsearch = task.taskName.toLowerCase().includes(searchTask);

        let matchstatus =
            category === "all" || task.status === category;

        return matchsearch && matchstatus;
    })

    filter.forEach((elem) => {

        let realIndex = taskArr.findIndex((task) => {
            return task.taskName === elem.taskName &&
                task.date === elem.date;

        });

        let statusclr;

        if (body.classList.contains("dark-mode")) {
            if (elem.status === "pending") {
                statusclr = "#4B4A1A";
            } else {
                statusclr = "#1E4D3A";
            }
        } else {
            if (elem.status === "pending") {
                statusclr = "#eeefd8";
            } else {
                statusclr = "#badcc8";
            }
        }
        let currentDate = new Date().toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric"
        });
        card_ui.innerHTML += `<div id="cards">
                <div id="card-ui-top">
                    <h3 ><span class="card-status" style="background-color:${statusclr}">${elem.status}<span></h3>
                    <h2>${elem.taskName}</h2>
                    <h4><i class="fa-solid fa-folder-open"></i>${elem.type}</h4>
                    <h4><i class="fa-solid fa-calendar-week"></i>
                    ${elem.date}</h4>
                </div>
                <div id="card-ui-botton">
                    <button class="edit"   onclick="editCard('${elem.taskName}')">
                    <i class="fa-solid fa-pen-to-square"></i>Edit</button>
                    <button class="delete"  onclick="deleteCard(${realIndex})">
                    <i class="fa-solid fa-trash"></i>Delete</button>
                    <button class="completeTsk"  onclick="completedTask(${realIndex})">
                    <i class="fa-solid fa-check"></i>
                                ${elem.status === "completed" ? "Completed" : "Complete"}
</button>
                </div>
            </div>`

    })
    total_task.innerHTML = taskArr.length;

    pending_task.innerHTML = taskArr.filter(elem => elem.status === "pending").length;
    complete_task.innerHTML = taskArr.filter(elem => elem.status === "completed").length;
    // editBtn.style.backgroundColor="blue";



    //console.log(total_task)
}
ui();

form.addEventListener("submit", (event) => {
    event.preventDefault();
    let taskName = event.target[0].value;
    let type = event.target[1].value;
    let currentDate = new Date().toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric"
    });

    //console.log(taskName);
    //console.log(type)

    if (taskName.trim() === "" || type.trim() === "") return;

    let obj = {
        taskName,
        type,
        date: currentDate,
        status: "pending"
    }

    if (updateIndex !== null) {
        taskArr[updateIndex] = obj;
        updateIndex = null;
        localStorage.setItem("tasks", JSON.stringify(taskArr))

    }
    else {
        taskArr.push(obj);
        localStorage.setItem("tasks", JSON.stringify(taskArr))


    }


    ui();
    form.reset();
    console.log(taskArr)
})

const editCard = (name) => {
    let task = taskArr.find((elem) => {
        return elem.taskName === name
    })
    updateIndex = taskArr.findIndex((elem) => {
        return elem.taskName === name
    })
    form[0].value = task.taskName;
    form[1].value = task.type;

}

const deleteCard = (realIndex) => {
    taskArr.splice(realIndex, 1);
    localStorage.setItem("tasks", JSON.stringify(taskArr))
    ui();

}

const completedTask = (realIndex) => {
    taskArr[realIndex].status = "completed";

    console.log(taskArr[realIndex]);


    // completeBtn.innerHTML= "completed";
    localStorage.setItem("tasks", JSON.stringify(taskArr));
    ui();



}

category_type.addEventListener("change", () => {
    ui();
})

search.addEventListener("input", () => {
    ui();
})

clearAll.addEventListener("click", (elem) => {
    taskArr = [];
    localStorage.setItem("tasks", JSON.stringify(taskArr));
    ui();

})

darkMode.addEventListener("click", () => {
    body.classList.add("dark-mode");
    darkMode.style.display = "none";
    lightMode.style.display = "flex";
    ui();
});

lightMode.addEventListener("click", () => {
    body.classList.remove("dark-mode");
    darkMode.style.display = "flex";
    lightMode.style.display = "none";
    ui();
});
