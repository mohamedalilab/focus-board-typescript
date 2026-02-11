import FullList from "./model/fullList";
import ListItem from "./model/ListItem";
import ListTemplate from "./templates/listTemplate";

const initApp = (): void => {
  // create task list & list template
  const fullList = FullList.instance;
  const listTemplate = ListTemplate.instance;
  // get new task form:
  let taskForm = document.querySelector(".new-task-form") as HTMLFormElement;
  // handle form submit to add new ask
  taskForm.addEventListener("submit", (e: SubmitEvent): void => {
    e.preventDefault(); // 1. prevent page refresh

    // 2. get the input element
    let taskInput = document.querySelector(".input") as HTMLInputElement;
    let taskText: string = taskInput.value.trim();
    // 3. check if input value is empty !!!!!!!!
    if (!taskText?.length) return;

    // 4. create new list item & add task to FullList
    // generate a unique ID for the task
    let taskId: string = crypto.randomUUID();
    const newTask = new ListItem(taskId, taskText);
    fullList.addItem(newTask);

    // 5. reset the input field and set focus for better UX
    taskInput.value = "";
    taskInput.focus();
    listTemplate.render(fullList);
  });
  
  // handle delete all tasks:
  let clearAllBtn = document.getElementById("clear-btn") as HTMLButtonElement;
  
  clearAllBtn.addEventListener("click", () => {
    // 1. ask user to make sure if he want to delete all tasks
    alert("Do you want clear all tasks?");
    // 2. clea all tasks with clearList()
    fullList.clearList();
    // 3. render list template again
    listTemplate.render(fullList);
  });
  // load saved tasks from localStorage & render them at startup
  // important !!!!!!!!!!!!!
  fullList.load();
  listTemplate.render(fullList);
};

// run initApp once the DOM is fully loaded
// important !!!!!!!!!
document.addEventListener("DOMContentLoaded", initApp);
