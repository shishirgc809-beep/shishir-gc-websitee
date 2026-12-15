// Responsive navigation
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));
}
const year = document.getElementById("current-year");
if (year) year.textContent = new Date().getFullYear();

// Highlight the navigation link for the section currently in view.
const sections = document.querySelectorAll("main section[id]");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) {
      document.querySelectorAll(".nav-link").forEach(link =>
        link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`)
      );
    }
  }), { rootMargin: "-30% 0px -60% 0px" });
  sections.forEach(section => observer.observe(section));
}

// Full-stack request cycle simulation.
const runRequest = document.getElementById("run-request");
if (runRequest) runRequest.addEventListener("click", () => {
  const name = document.getElementById("user-name").value.trim() || "Guest";
  const steps = [...document.querySelectorAll(".cycle-step")];
  const labels = [
    ["Request prepared", "Browser sends the sample name to the server."],
    ["Request processed", "Server validates the submitted value."],
    ["Data operation", `Database simulation stores a record for ${name}.`],
    ["Response returned", `The browser receives: Welcome, ${name}!`]
  ];
  steps.forEach((step, index) => {
    step.classList.add("done");
    step.classList.toggle("active", index === 3);
    step.querySelector("small").textContent = labels[index][0];
  });
  const result = document.getElementById("request-result");
  result.textContent = labels.map((item, i) => `${i + 1}. ${item[1]}`).join(" ");
  result.classList.add("success");
});

// HTML profile preview: update text nodes safely rather than injecting HTML.
const profileForm = document.getElementById("profile-form");
if (profileForm) profileForm.addEventListener("submit", event => {
  event.preventDefault();
  document.querySelector("#html-preview h3").textContent =
    document.getElementById("profile-title").value || "Untitled profile";
  document.querySelector("#html-preview p").textContent =
    document.getElementById("profile-description").value || "Add a short description.";
});

// CSS property playground.
const cssCard = document.getElementById("css-preview-card");
if (cssCard) {
  const colour = document.getElementById("css-colour");
  const radius = document.getElementById("css-radius");
  const size = document.getElementById("css-size");
  const updateCss = () => {
    cssCard.style.color = colour.value;
    cssCard.style.borderRadius = `${radius.value}px`;
    cssCard.querySelector("h3").style.fontSize = `${size.value}px`;
    document.getElementById("radius-value").textContent = `${radius.value}px`;
    document.getElementById("size-value").textContent = `${size.value}px`;
  };
  [colour, radius, size].forEach(control => control.addEventListener("input", updateCss));
  updateCss();
}

// JavaScript task-list demonstration.
const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCount = document.getElementById("todo-count");
function updateTodoCount() {
  const items = [...todoList.querySelectorAll(".todo-item")];
  const remaining = items.filter(item => !item.querySelector("input").checked).length;
  todoCount.textContent = `${remaining} of ${items.length} tasks remaining`;
}
function addTodo(text) {
  const li = document.createElement("li");
  li.className = "todo-item";
  const label = document.createElement("label");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  const span = document.createElement("span");
  span.textContent = text;
  label.append(checkbox, span);
  const remove = document.createElement("button");
  remove.type = "button";
  remove.className = "remove-task";
  remove.setAttribute("aria-label", "Remove task");
  remove.textContent = "×";
  li.append(label, remove);
  todoList.append(li);
}
if (todoForm) {
  todoForm.addEventListener("submit", event => {
    event.preventDefault();
    const value = todoInput.value.trim();
    if (!value) return;
    addTodo(value);
    todoInput.value = "";
    updateTodoCount();
  });
  todoList.addEventListener("change", event => {
    if (event.target.matches('input[type="checkbox"]')) {
      event.target.closest(".todo-item").classList.toggle("completed", event.target.checked);
      updateTodoCount();
    }
  });
  todoList.addEventListener("click", event => {
    const remove = event.target.closest(".remove-task");
    if (remove) {
      remove.closest(".todo-item").remove();
      updateTodoCount();
    }
  });
  updateTodoCount();
}


// Feedback form demo: keeps submitted feedback in this browser only.
const feedbackForm = document.getElementById("feedback-form");
if (feedbackForm) {
  feedbackForm.addEventListener("submit", event => {
    event.preventDefault();
    const feedback = {
      name: document.getElementById("feedback-name").value.trim(),
      email: document.getElementById("feedback-email").value.trim(),
      message: document.getElementById("feedback-message").value.trim(),
      submittedAt: new Date().toISOString()
    };
    if (!feedback.name || !feedback.email || !feedback.message) return;
    try {
      const saved = JSON.parse(localStorage.getItem("shishirSiteFeedback") || "[]");
      saved.push(feedback);
      localStorage.setItem("shishirSiteFeedback", JSON.stringify(saved));
      const status = document.getElementById("feedback-status");
      status.textContent = "Thank you! Your feedback has been saved in this browser.";
      status.classList.add("success");
      feedbackForm.reset();
    } catch (error) {
      document.getElementById("feedback-status").textContent = "Feedback could not be saved in this browser. Please try again.";
    }
  });
}
