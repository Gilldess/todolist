const popup = document.getElementById("popup");
const add = document.getElementById("add-list");
const close = document.getElementById("close");
const deleteAll = document.getElementById("delet-all");
// input
const form = document.getElementById("form-list");
const high = document.getElementById("high");
const medium = document.getElementById("medium");
const low = document.getElementById("low");

add.addEventListener("click", () => {
  popup.style.display = "flex";
});
close.addEventListener("click", () => {
  popup.style.display = "none";
});

let dataList = JSON.parse(localStorage.getItem("data")) || [];

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const inputData = new FormData(form);
  const lists = {
    name: inputData.get("name"),
    position: inputData.get("position"),
    date: inputData.get("date"),
    priority: inputData.get("priority"),
    task: inputData.get("task"),
    status: "inprogress",
    done: false,
  };
  dataList.push(lists);
  localStorage.setItem("data", JSON.stringify(dataList));
  renderList();
  popup.style.display = "none";
  form.reset();
});

deleteAll.addEventListener("click", (e) => {
  dataList.length = 0;
  renderList();
});
function taskCard(tasks, index) {
  return `
    <div class="content-card" data-index="${index}">
      <div class="task">
        <input type="checkbox" ${tasks.done ? "checked" : ""} />
        <p>${tasks.task}</p>
      </div>
      <div class="information-card">
        <div class="profile">
          <i class="bx bx-user-circle"></i>
          <div class="ket-pp">
            <p>${tasks.name}</p>
            <p>${tasks.position}</p>
          </div>
        </div>
        <p>${tasks.date}</p>
          <select class="status">
            <option value="inprogress" ${tasks.status === "inprogress" ? "selected" : ""}>inprogress</option>
            <option value="pending" ${tasks.status === "pending" ? "selected" : ""}>pending</option>
            <option value="suscces" ${tasks.status === "suscces" ? "selected" : ""}>suscces</option>
          </select>
        <i data-index="${index}" class="bx bx-trash-alt"></i>
      </div>
    </div>
  `;
}

function renderList() {
  high.innerHTML = "";
  medium.innerHTML = "";
  low.innerHTML = "";
  dataList.forEach((item, index) => {
    if(item.done === true)return;

    if (item.priority === "high") {
      high.innerHTML += taskCard(item, index);
    } else if (item.priority === "medium") {
      medium.innerHTML += taskCard(item, index);
    } else if (item.priority === "low") {
      low.innerHTML += taskCard(item, index);
    }
  });
}
renderList();

const container = document.getElementById("container-card");

container.addEventListener("change", (e) => {
  e.preventDefault();
  if (e.target.classList.contains("status")) {
    const select = e.target;
    const card = select.closest(".content-card");
    const index = card.dataset.index;

    dataList[index].status = select.value;
    localStorage.setItem("data", JSON.stringify(dataList));

      const colors = {
      inprogress: "#2563eb",
      pending: "#facc15",
      suscces: "#16a34a"
    };

    select.style.backgroundColor = colors[select.value];
  }
});
document.addEventListener("change", (e) => {
  if (e.target.type === "checkbox") {
    const card = e.target.closest(".content-card");
    const index = card.dataset.index;

    dataList[index].done = true;

    localStorage.setItem("data", JSON.stringify(dataList));

    renderList();
  }
});

document.addEventListener("click", (e) => {
  if (e.target.classList.contains("bx-trash-alt")) {
    const index = e.target.dataset.index;
    dataList.splice(index, 1);
    renderList();
  }
});
