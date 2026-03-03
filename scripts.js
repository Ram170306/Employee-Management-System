function validateLeaveForm() {
  const reason = document.forms["leaveForm"]["reason"].value.trim();
  const fromDate = document.forms["leaveForm"]["from_date"].value;
  const toDate = document.forms["leaveForm"]["to_date"].value;

  if (!reason) {
    showToast("Please enter leave reason.");
    return false;
  }
  if (!fromDate) {
    showToast("Please select start date.");
    return false;
  }
  if (!toDate) {
    showToast("Please select end date.");
    return false;
  }
  if (fromDate > toDate) {
    showToast("From Date cannot be after To Date.");
    return false;
  }
  showToast("Leave form submitted successfully!", "success");
  return true;
}

function validateTaskForm() {
  const title = document.forms["taskForm"]["title"].value.trim();
  const description = document.forms["taskForm"]["description"].value.trim();
  const dueDate = document.forms["taskForm"]["due_date"].value;

  if (!title) {
    showToast("Please enter task title.");
    return false;
  }
  if (!description) {
    showToast("Please enter task description.");
    return false;
  }
  if (!dueDate) {
    showToast("Please select due date.");
    return false;
  }
  showToast("Task assigned successfully!", "success");
  return true;
}

// Toast notification
function showToast(message, type = "error") {
  let toast = document.getElementById("custom-toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "custom-toast";
    toast.style.position = "fixed";
    toast.style.bottom = "30px";
    toast.style.right = "30px";
    toast.style.padding = "16px 24px";
    toast.style.borderRadius = "8px";
    toast.style.background = "#064380";
    toast.style.color = "#fff";
    toast.style.fontWeight = "bold";
    toast.style.zIndex = "9999";
    toast.style.boxShadow = "0 4px 16px rgba(0,0,0,0.15)";
    toast.style.transition = "opacity 0.3s";
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.style.background = type === "success" ? "#2ecc40" : "#064380";
  toast.style.opacity = "1";
  setTimeout(() => {
    toast.style.opacity = "0";
  }, 2000);
}

window.onload = function() {
  // Highlight current nav link
  const currentPage = location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.style.textDecoration = "underline";
      link.style.fontWeight = "bold";
    }
  });

  // Personalized greeting if user name is stored
  const userName = localStorage.getItem("facultyName");
  const dashboardHeader = document.querySelector(".dashboard-container h1");
  if (userName && dashboardHeader) {
    dashboardHeader.textContent = `Welcome, ${userName}!`;
  }

  // Smooth scroll for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function(e) {
      const targetId = this.getAttribute("href").substring(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Logout confirmation
  const logoutLink = Array.from(navLinks).find(link => link.textContent.trim().toLowerCase() === "logout");
  if (logoutLink) {
    logoutLink.addEventListener("click", function(e) {
      if (!confirm("Are you sure you want to logout?")) {
        e.preventDefault();
      } else {
        localStorage.removeItem("facultyName");
      }
    });
  }

  // 🔄 Dynamic Background Color Animation
  let hue = 0;
  setInterval(() => {
    hue = (hue + 1) % 360;
    document.body.style.backgroundColor = `hsl(${hue}, 60%, 95%)`;
  }, 50);
};
f