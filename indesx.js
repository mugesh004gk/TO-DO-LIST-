let ips = document.querySelector(".ips");
let add = document.querySelector(".add");
let ors = document.querySelector(".ors");
let div2 = document.querySelector(".div2");

add.addEventListener("click", () => {
  if (!ips.value) {
    ors.innerHTML = "please enter the name";
  } else {
    ors.innerHTML = "";

    // Create a container for each task
    let task = document.createElement("div");
    task.classList.add("task");
    task.style.display = "flex";
    task.style.alignItems = "center";
    task.style.gap = "15px";
    task.style.margin = "10px";

    // Checkbox
    let check = document.createElement("input");
    check.type = "checkbox";
    check.classList.add("check");

    // Text
    let text = document.createElement("p");
    text.innerHTML = ips.value;
    text.classList.add("checkpara");

    // Delete button
    let delbtn = document.createElement("button");
    delbtn.innerHTML = "Delete";
    delbtn.classList.add("del");

    // Delete only this task
    delbtn.addEventListener("click", () => {
      task.remove();
    });

    // Add elements inside task row
    task.appendChild(check);
    task.appendChild(text);
    task.appendChild(delbtn);

    // Add task into div2
    div2.appendChild(task);

    // Clear input
    ips.value = "";
  }
});
