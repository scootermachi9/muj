document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".sidebar-menu li").forEach(item => {
    item.addEventListener("click", () => {
      alert("Record not found");
    });
  });
});

const reportsBtn = document.getElementById("reportsBtn");
  const reportsDropdown = document.getElementById("reportsDropdown");

  reportsBtn.addEventListener("click", () => {
    reportsDropdown.style.display =
      reportsDropdown.style.display === "block" ? "none" : "block";
  });

  // Optional: close dropdown when clicking outside
  document.addEventListener("click", (e) => {
    if (!reportsBtn.contains(e.target) && !reportsDropdown.contains(e.target)) {
      reportsDropdown.style.display = "none";
    }
  });
});


