const requests = [
  {
    color: "#f9f04b",
    date: "10th Dec, 2025",
    type: "Personal Leave",
    reason: "Family Event",
    module: "High Performance Computing",
    session: "Workshop",
    submitted: "1st Dec, 2025",
    status: "Submitted",
  },
  {
    color: "#b0f18b",
    date: "10th Dec, 2025",
    type: "Personal Leave",
    reason: "Family Event",
    module: "High Performance Computing",
    session: "Workshop",
    submitted: "1st Dec, 2025",
    status: "Submitted",
  },
  {
    color: "#ff9494",
    date: "10th Dec, 2025 - 22nd Dec, 2025",
    type: "Personal Leave",
    reason: "Family Event",
    module: "High Performance Computing",
    session: "Workshop",
    submitted: "1st Dec, 2025",
    status: "Submitted",
  },
  {
    color: "#b0f18b",
    date: "10th Dec, 2025",
    type: "Personal Leave",
    reason: "Family Event",
    module: "High Performance Computing",
    session: "Workshop",
    submitted: "1st Dec, 2025",
    status: "Submitted",
  },
  {
    color: "#b0f18b",
    date: "10th Dec, 2025",
    type: "Personal Leave",
    reason: "Family Event",
    module: "High Performance Computing",
    session: "Workshop",
    submitted: "1st Dec, 2025",
    status: "Submitted",
  },
];

const list = document.getElementById("requests-list");
const applyRequestButton = document.getElementById("apply-request-btn");
const requestDrawer = document.getElementById("request-drawer");
const drawerBackdrop = document.getElementById("drawer-backdrop");
const requestForm = document.getElementById("request-form");
const reasonInput = document.getElementById("reason-input");
const attachmentInput = document.getElementById("attachment-input");
const clearRequestButton = document.getElementById("clear-request-btn");
const requestToast = document.getElementById("request-toast");

function getDateLabel() {
  const now = new Date();
  const day = now.getDate();
  const month = now.toLocaleString("en-US", { month: "short" });
  const year = now.getFullYear();
  const suffix =
    day % 10 === 1 && day !== 11
      ? "st"
      : day % 10 === 2 && day !== 12
      ? "nd"
      : day % 10 === 3 && day !== 13
      ? "rd"
      : "th";
  return `${day}${suffix} ${month}, ${year}`;
}

function renderRequests() {
  list.innerHTML = requests
    .map(
      (request) => `
      <div class="request-row">
        <div class="request-indicator" style="background:${request.color};"></div>
        <div>
          <div class="request-date">${request.date}</div>
        </div>
        <div>
          <div class="request-type">${request.type}</div>
          <div class="request-sub">${request.reason}</div>
        </div>
        <div>
          <div class="request-module">${request.module}</div>
          <div class="request-meta">${request.session}</div>
        </div>
        <div>
          <div class="request-submitted">${request.submitted}</div>
          <div class="request-status">${request.status}</div>
        </div>
      </div>
    `
    )
    .join("");
}

function toggleDrawer(show) {
  requestDrawer.classList.toggle("open", show);
  drawerBackdrop.classList.toggle("open", show);
  requestDrawer.setAttribute("aria-hidden", String(!show));
}

function showToast() {
  requestToast.classList.add("show");
  setTimeout(() => requestToast.classList.remove("show"), 2200);
}

applyRequestButton.addEventListener("click", () => toggleDrawer(true));
drawerBackdrop.addEventListener("click", () => toggleDrawer(false));

clearRequestButton.addEventListener("click", () => {
  reasonInput.value = "";
  attachmentInput.value = "";
});

requestForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!reasonInput.value.trim()) return;

  requests.unshift({
    color: "#b0f18b",
    date: getDateLabel(),
    type: "Leave Request",
    reason: reasonInput.value.trim(),
    module: "High Performance Computing",
    session: "Workshop",
    submitted: getDateLabel(),
    status: "Submitted",
  });

  renderRequests();
  requestForm.reset();
  toggleDrawer(false);
  showToast();
});

renderRequests();
