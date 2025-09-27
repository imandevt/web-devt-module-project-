document.addEventListener("DOMContentLoaded", () => {
  console.log("Impactful Minds website loaded successfully!");
});

// Select all team members
const teamMembers = document.querySelectorAll(".team-member");

teamMembers.forEach(member => {
  // Event listener for click
  member.addEventListener("click", () => {
    // Remove "active" class from all members
    teamMembers.forEach(m => m.classList.remove("active"));
    // Add "active" class to the clicked member
    member.classList.add("active");
  });

  // Optional: add a hover listener (logs to console)
  member.addEventListener("mouseenter", () => {
    console.log(`Hovered over: ${member.querySelector("h3").textContent}`);
  });
});

  document.getElementById("getInvolvedBtn").addEventListener("click", () => {
    window.location.href = "join.html";
  });
