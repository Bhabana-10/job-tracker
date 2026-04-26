const API_URL = "http://localhost:8081/api/jobs";

const form = document.getElementById("jobForm");
let editId = null;

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const job = {
    companyName: document.getElementById("companyName").value,
    role: document.getElementById("role").value,
    appliedDate: document.getElementById("appliedDate").value,
    status: document.getElementById("status").value,
    location: document.getElementById("location").value,
  };

  if (editId) {
    await fetch(`${API_URL}/${editId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });
    editId = null;
    document.getElementById("editBanner").classList.remove("show");
    document.getElementById("submitBtn").textContent = "Add Job";
    document.getElementById("submitBtn").classList.remove("editing");
    showToast("Application updated!", "✅");
  } else {
    await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(job),
    });
    showToast("Application added!", "🎉");
  }

  form.reset();
  loadJobs();
});

async function loadJobs() {
  try {
    const res = await fetch(API_URL);
    const jobs = await res.json();
    window._jobs = jobs;
    updateDashboard(jobs);
    renderTable();
  } catch (err) {
    console.error("Failed to load jobs:", err);
  }
}

function updateDashboard(jobs) {
  document.getElementById("appliedCount").innerText =
    jobs.filter((j) => j.status === "Applied").length;
  document.getElementById("interviewCount").innerText =
    jobs.filter((j) => j.status === "Interview").length;
  document.getElementById("offerCount").innerText =
    jobs.filter((j) => j.status === "Offer").length;
  document.getElementById("rejectedCount").innerText =
    jobs.filter((j) => j.status === "Rejected").length;
}

async function deleteJob(id) {
  await fetch(`${API_URL}/${id}`, { method: "DELETE" });
  loadJobs();
}

async function editJob(id) {
  const res = await fetch(API_URL);
  const jobs = await res.json();
  const job = jobs.find((j) => j.id === id);

  document.getElementById("companyName").value = job.companyName;
  document.getElementById("role").value = job.role;
  document.getElementById("appliedDate").value = job.appliedDate;
  document.getElementById("status").value = job.status;
  document.getElementById("location").value = job.location;

  editId = id;
}

loadJobs();