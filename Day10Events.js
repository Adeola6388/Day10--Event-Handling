const clickBox = document.getElementById("click-Box");
const hoverBox = document.getElementById("hover-Box");
const resetBtn = document.getElementById("reset-Btn");
const simulateBtn = document.getElementById("simulate-Btn");
const eventLog = document.getElementById("event-Log");
const doubleClickBox = document.getElementById("doubleclick-box");

function log(message) {
    console.log(message);
  const line = document.createElement("div");
  line.textContent = message;
  eventLog.appendChild(line);
  // keep the newest event in view
  eventLog.scrollTop = eventLog.scrollHeight;
}
let clickcount = 0;
clickBox.addEventListener("click", () => {
    clickcount++;
    clickBox.classList.add("clicked");
    clickBox.textContent = `Clicked ${clickcount} times`;
    log(`Clicked the box (${clickcount})`);
});
let hoverCount = 0;
hoverBox.addEventListener("mouseenter", () => {
    hoverBox.style.backgroundColor = "#fff3cd";
    hoverBox.textContent = `Mouse is Hovering!`;
    log(`Mouse entered the hover box`);
});

hoverBox.addEventListener("mouseleave", () => {
    hoverBox.style.backgroundColor = '';
    hoverBox.textContent = "Hover Over Me";
    log("Mouse left the hover box");
});

resetBtn.addEventListener("click", () => {
    clickcount = 0;
    clickBox.classList.remove("clicked");
    clickBox.textContent = "Click Me!";
    hoverBox.style.backgroundColor = '';
    hoverBox.textContent = "Hover Over Me!";
    eventLog.innerHTML = '';
    log("All reset!");
});

simulateBtn.addEventListener("click", () => {
    log("Simulating actions...");
    clickBox.click(); // triggers the click listener
    const enter = new MouseEvent('mouseenter', { bubbles: true });
    const leave = new MouseEvent('mouseleave', { bubbles: true });
    hoverBox.dispatchEvent(enter); // triggers mouseenter listener
    setTimeout(() => {hoverBox.dispatchEvent(leave); }, 880);
});

    // Add the event listener for double click
doubleClickBox.addEventListener("dblclick", () => {
    log("Double clicked the box");
    clickCount += 2; // Increment by 2 for double click
  doubleClickBox.style.backgroundColor = "blue";
  doubleClickBox.textContent = `Double Clicked! Total: ${clickCount}`;
  log(`Box double clicked! Total clicks: ${clickCount}`);
});
