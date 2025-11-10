// Modal Fee Data
const modal = document.getElementById("feesModal");
const btn = document.getElementById("checkFeesBtn");
const span = document.querySelector(".close");
const feesData = document.getElementById("feesData");

btn.onclick = async function() {
  modal.style.display = "flex";
  const res = await fetch("fees.json");
  const data = await res.json();

  feesData.innerHTML = data.courses.map(c => 
    `<p><strong>${c.name}</strong>: ${c.fees}</p>`
  ).join("");
};

span.onclick = () => modal.style.display = "none";
window.onclick = (e) => { if (e.target === modal) modal.style.display = "none"; };

// Lead Form Submit
const form = document.getElementById("leadForm");
const msg = document.getElementById("formMsg");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  msg.textContent = "Submitting...";

  const formData = Object.fromEntries(new FormData(form));

  try {
    const res = await fetch("https://eoc0uho0lc6u8qa.m.pipedream.net", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData)
    });

    if (res.ok) {
      msg.textContent = "✅ Submitted successfully!";
      form.reset();
    } else {
      msg.textContent = "❌ Submission failed. Try again!";
    }
  } catch {
    msg.textContent = "⚠️ Network error!";
  }
});
