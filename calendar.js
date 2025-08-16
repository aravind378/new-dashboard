const monthYear = document.getElementById("month-year");
const calendarBody = document.getElementById("calendar-body");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");

let currentDate = new Date();

function renderCalendar(date) {
  const year = date.getFullYear();
  const month = date.getMonth();

  monthYear.textContent = date.toLocaleString('default', { month: 'long' }) + " - " + year;

  calendarBody.innerHTML = "";
  let firstDay = new Date(year, month, 1).getDay(); // Sunday = 0
  if (firstDay === 0) firstDay = 7; // Monday start

  const daysInMonth = new Date(year, month + 1, 0).getDate();

  let row = document.createElement("tr");
  let cellCount = 1;

  // Empty cells before start
  for (let i = 1; i < firstDay; i++) {
    row.appendChild(document.createElement("td"));
    cellCount++;
  }

  // Days
  for (let day = 1; day <= daysInMonth; day++) {
    let cell = document.createElement("td");
    cell.textContent = day;
    row.appendChild(cell);
    if (cellCount % 7 === 0) {
      calendarBody.appendChild(row);
      row = document.createElement("tr");
    }
    cellCount++;
  }

  // Fill last row
  if (row.children.length > 0) {
    while (row.children.length < 7) {
      row.appendChild(document.createElement("td"));
    }
    calendarBody.appendChild(row);
  }
}

prevBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() - 1);
  renderCalendar(currentDate);
});

nextBtn.addEventListener("click", () => {
  currentDate.setMonth(currentDate.getMonth() + 1);
  renderCalendar(currentDate);
});

renderCalendar(currentDate);
