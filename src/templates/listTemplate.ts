import type FullList from "../model/fullList";

// Interface for the DOM template handling
interface DOMList {
  ul: HTMLUListElement;
  clear(): void;
  render(fullList: FullList): void;
}

// Handles rendering the task list in the DOM
export default class ListTemplate implements DOMList {
  // Singleton instance
  static instance: ListTemplate = new ListTemplate();
  ul: HTMLUListElement;

  private constructor() {
    this.ul = document.querySelector(".task-list") as HTMLUListElement;
  }
  // [1] clears the current task list
  clear(): void {
    this.ul.innerText = "";
  }
  // [2] Renders all tasks into the DOM
  render(fullList: FullList): void {
    // 1. clear list to start new
    this.clear();
    fullList.list.forEach((task) => {
      // 2. <li> as row wrapper
      let taskRow = document.createElement("li");
      taskRow.className = "task";
      // 3. add props to checkbox element
      let input = document.createElement("input");
      Object.assign(input, {
        id: task.id,
        checked: task.checked,
        type: "checkbox",
      });
      // 4. add class into classList prop
      input.classList.add("task-checkbox"),
        // 5. attach checkItem() to checkbox for handling changes
        input.addEventListener("change", () => {
          // toggle check & render list for any chamge you add
          fullList.checkItem(task.id);
          // important !!!!!!!!!!!!!!!
          // remember make render for apply any change you mak in future
          this.render(fullList);
        });
      // 6. Task content container - important for css
      let taskContent = document.createElement("div");
      taskContent.className = "task-content";
      // 7. label element that will display item
      let label = document.createElement("label");
      label.className = "task-title";
      label.setAttribute("for", task.id);
      label.textContent = task.item;

      // 8. delete item button
      const deleteBtn = document.createElement("button");
      deleteBtn.className = "delete-btn";
      deleteBtn.textContent = "X";

      deleteBtn.addEventListener("click", () => {
        fullList.removeItem(task.id);
        this.render(fullList);
      });

      // 9. add children to its parents
      taskContent.append(label, deleteBtn);
      taskRow.append(input, taskContent);
      // 10 add each task row list element
      this.ul.append(taskRow);

      // 11. add items list length in list-count div
      // const tasksCountDiv = document.querySelector(
      //   ".tasks-count"
      // ) as HTMLElement;
      // let tasksCounter = fullList.list.length;
      // if (tasksCounter)
      //   return (tasksCountDiv.textContent = `${tasksCounter} tasks`);
    });
  }
}
