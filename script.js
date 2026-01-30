function addTask() {
  const input = document.getElementById("taskInput");
  if (!input.value) return;

  const li = document.createElement("li");
  li.innerHTML = `${input.value} <span onclick="this.parentElement.remove()" style="cursor:pointer">❌</span>`;
  document.getElementById("taskList").appendChild(li);
  input.value = "";
}

function searchTask() {
  let filter = document.getElementById("search").value.toLowerCase();
  document.querySelectorAll("#taskList li").forEach(li => {
    li.style.display = li.textContent.toLowerCase().includes(filter) ? "" : "none";
  });
}
