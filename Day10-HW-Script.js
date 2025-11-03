// Step 1: Select Elements
const clickBox = document.getElementById("clickBox");
const hoverBox = document.getElementById("hoverBox");
const resetBtn = document.getElementById("resetBtn");
const simulateBtn = document.getElementById("simulateBtn");
const logDiv = document.getElementById("log");
const usernameInput = document.getElementById("usernameInput");
const submitBtn = document.getElementById("submitBtn");
const doubleClickBox = document.getElementById("doubleClickBox");
const doubleBox = document.getElementById("doubleBox");

// Utility function to log events
function log(message) {
  const entry = document.createElement("div");
  entry.textContent = message;
  log.appendChild(entry);
  log.scrollTop = log.scrollHeight;
   console.log(message);
  const logBox = document.getElementById("eventLog");
  const p = document.createElement("p");
  p.textContent = message;
  logDiv.appendChild(p);
  logDiv.scrollTop = logDiv.scrollHeight;
  newLog.textContent = message;
  logBox.appendChild(newLog);
}

// Step 2: Handle Click
let clickCount = 0;
clickBox.addEventListener("click", () => {
  clickCount++;
  clickBox.style.backgroundColor = "#9be7ff";
  clickBox.textContent = `Clicked ${clickCount}`;
  log(`Clicked box ${clickCount} time(s)`);
});

// Step 3: Handle Hover (mouseenter + mouseleave)
hoverBox.addEventListener("mouseenter", () => {
  hoverBox.style.backgroundColor = "yellow";
  hoverBox.textContent = "Hovered!";
  console.log("Mouse entered hover box");
});
hoverBox.addEventListener("mouseleave", () => {
  hoverBox.style.backgroundColor = "lightgray";
  hoverBox.textContent = "Hover Me";
  console.log("Mouse left hover box");
});

// Step 4: Handle Double Click
doubleBox.addEventListener("dblclick", () => {
  doubleBox.style.backgroundColor = "lightgreen";
  doubleBox.textContent = "Double Clicked!";
  console.log("Double click detected on doubleBox");
});

// Step 5: Reset Button
resetBtn.addEventListener("click", () => {
  clickCount = 0;
  clickBox.style.backgroundColor = hoverBox.style.backgroundColor = doubleBox.style.backgroundColor = "lightgray";
  clickBox.textContent = "Click Me";
  hoverBox.textContent = "Hover Me";
  doubleBox.textContent = "Double Click Me";
  log.innerHTML = "";
  console.log("Reset all boxes and logs");
});

// Step 6: Simulate Events Programmatically
simulateBtn.addEventListener("click", () => {
  log("Simulating click + hover + dblclick...");
  clickBox.click();
  hoverBox.dispatchEvent(new Event("mouseenter"));
  hoverBox.dispatchEvent(new Event("mouseleave"));
  doubleBox.dispatchEvent(new Event("dblclick"));
  console.log("Simulation complete ✅");
});

// Step 7: Keyup or Keydown Event
usernameInput.addEventListener("keydown", (event) => {
    log(`Key pressed: ${event.key}`);
});

//  Step 8: Log a message when submit button is clicked
submitBtn.addEventListener("click", () => {
  const username = usernameInput.value.trim();
    if (username) {
        log(`Username submitted: ${username}`);
    } else {
        log("Form Submitted: No username entered.");
    }
});

