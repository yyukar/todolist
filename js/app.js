document.addEventListener("DOMContentLoaded", () => {
  // Get elements from the page
  const input = document.getElementById("task");
  const addBtn = document.getElementById("addBtn");
  const list = document.getElementById("list");

  // Create toast instances (we will show/hide them from JS)
  const toastSuccess = new bootstrap.Toast(document.getElementById("toastSuccess"));
  const toastError = new bootstrap.Toast(document.getElementById("toastError"));

  // Helper functions to show notifications
  const showSuccess = () => toastSuccess.show();
  const showError = () => toastError.show();

  // Add a delete button (×) inside a given <li>
  function attachCloseButton(li) {
    const span = document.createElement("span"); // create a small element
    span.className = "close";                    // style it with CSS (.close)
    span.textContent = "×";                      // visible delete icon
    li.appendChild(span);                        // put it inside the <li>
  }

  // Add delete buttons to the tasks that already exist in HTML
  list.querySelectorAll("li").forEach((li) => attachCloseButton(li));

  // Add a new task to the list
  function addTask() {
    const value = input.value.trim(); // remove extra spaces

    // If input is empty, show error toast and stop
    if (!value) {
      showError();
      return;
    }

    // Create a new <li> and fill it with the task text
    const li = document.createElement("li");
    li.textContent = value;

    // Add the delete button to the new item
    attachCloseButton(li);

    // Add the new item to the end of the list
    list.appendChild(li);

    // Reset input and focus back for convenience
    input.value = "";
    input.focus();

    // Show success toast
    showSuccess();
  }

  // Click "Add" button to add a task
  addBtn.addEventListener("click", addTask);

  // Press Enter in the input to add a task
  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
  });

  // Handle clicks inside the list with a single listener (event delegation)
  list.addEventListener("click", (e) => {
    const target = e.target;

    // If the delete button (×) was clicked, remove that <li>
    if (target.classList.contains("close")) {
      const li = target.closest("li");
      if (li) li.remove();
      return; // stop so we don't toggle checked
    }

    // Otherwise, toggle the "checked" state for the clicked task
    const li = target.closest("li");
    if (li) li.classList.toggle("checked");
  });
});
