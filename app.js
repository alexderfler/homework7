console.log("Hello World!");

const name = "Alexander Derfler";
let hasDownloadedResume = false;

function showGreeting(name) {
  return "Hello, my name is " + name + "! Welcome to my portfolio!";
}

function daysUntilDeadline(submissionDate) {
  const deadline = new Date(submissionDate);
  const today = new Date();
  const timeDifference = deadline - today;
  const daysDifference = Math.ceil(timeDifference / (1000 * 3600 * 24));
  return daysDifference;
}

document.addEventListener("DOMContentLoaded", () => {
  const greetingMessage = document.querySelector("#summary .lead");
  if (greetingMessage) {
    greetingMessage.textContent = showGreeting(name);
  }

  const downloadButton = document.getElementById("downloadResume");
  if (downloadButton) {
    downloadButton.addEventListener("click", () => {
      if (!hasDownloadedResume) {
        alert("Your resume is downloaded successfully!");
        hasDownloadedResume = true;
      }
    });
  }

  const capstoneDeadlineDays = daysUntilDeadline("2025-12-03");
  const deadlineDisplay = document.getElementById("projectDeadlineDays");
  if (deadlineDisplay) {
    deadlineDisplay.textContent = capstoneDeadlineDays;
  }
});
