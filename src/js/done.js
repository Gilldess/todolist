const doneHigh = document.getElementById("done-high");
const doneMedium = document.getElementById("done-medium");
const doneLow = document.getElementById("done-low");
const deletAll = document.getElementById("delet-all");

let dataList = JSON.parse(localStorage.getItem("data")) || [];

deletAll.addEventListener("click", () => {
  dataList = dataList.filter((task) => task.done === false);
  localStorage.setItem("data", JSON.stringify(dataList));
  renderDone();
  window.addEventListener("storage", () => {
    renderDone();
  });
})

function renderDone() {
  doneHigh.innerHTML = "";
  doneMedium.innerHTML = "";
  doneLow.innerHTML = "";

  const doneTasks = dataList.filter((task) => task.done === true);

  const date = new Date();
  function card(task) {
    return `
    <div class="content-card">
      <div class="task">
        <input type="checkbox" checked disabled />
        <p style="text-decoration: line-through;">
          ${task.task}
        </p>
      </div>
      <div class="information-card">
        <div class="profile">
          <i class="bx bx-user-circle"></i>
          <div class="ket-pp">
            <p>${task.name}</p>
            <p>${task.position}</p>
          </div>
        </div>
        <p>${date.toLocaleDateString()}</p>
      </div>
    </div>`
  }
  doneTasks.forEach((task) => {
    if (task.priority === "high") {
      doneHigh.innerHTML += card(task);
    } else if (task.priority === "medium") {
      doneMedium.innerHTML += card(task);
    } else if (task.priority === "low") {
      doneLow.innerHTML += card(task);
    } else {
      alert("error");
    }
  });
}

renderDone();
