// Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Showcase Category Filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const designCards = document.querySelectorAll(".design-card");

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach((b) => {
      b.classList.remove("active");
      b.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");

    designCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});

// Space & Decor Estimator
const spaceType = document.getElementById("spaceType");
const areaRange = document.getElementById("areaRange");
const areaValue = document.getElementById("areaValue");
const stylePills = document.querySelectorAll("#styleGroup .pill");
const estimatePrice = document.getElementById("estimatePrice");
const estimateDays = document.getElementById("estimateDays");
const applyEstimateBtn = document.getElementById("applyEstimateBtn");

let selectedRate = 1;
let selectedStyleName = "Simple Work";

function updateEstimate() {
  const area = Number(areaRange.value);
  const spaceMultiplier = Number(spaceType.value);
  areaValue.textContent = `${area} sq. ft.`;

  const baseLow = Math.round((160 + area * 1.95) * spaceMultiplier * selectedRate);
  const baseHigh = Math.round(baseLow * 1.32);

  const minDays = Math.max(2, Math.round((area / 90) * selectedRate + 1));
  const maxDays = minDays + 2;

  estimatePrice.textContent = `$${baseLow.toLocaleString()} – $${baseHigh.toLocaleString()}`;
  estimateDays.textContent = `${minDays}–${maxDays} Days`;
}

stylePills.forEach((pill) => {
  pill.addEventListener("click", () => {
    stylePills.forEach((p) => p.classList.remove("active"));
    pill.classList.add("active");
    selectedRate = Number(pill.dataset.rate);
    selectedStyleName = pill.textContent.trim();
    updateEstimate();
  });
});

spaceType.addEventListener("change", updateEstimate);
areaRange.addEventListener("input", updateEstimate);
updateEstimate();

// Apply Estimate or Package to Inquiry Form
const workCategory = document.getElementById("workCategory");
const projectNotes = document.getElementById("projectNotes");

applyEstimateBtn.addEventListener("click", () => {
  const spaceLabel = spaceType.options[spaceType.selectedIndex].text;
  if (selectedStyleName === "Both Combined") {
    workCategory.value = "Simple Work + New Decoration";
  } else {
    workCategory.value = selectedStyleName;
  }
  projectNotes.value = `Interested in ${selectedStyleName} for ${spaceLabel} (~${areaRange.value} sq. ft.). Estimated range shown: ${estimatePrice.textContent}.`;
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  projectNotes.focus();
});

document.querySelectorAll(".package-select").forEach((link) => {
  link.addEventListener("click", () => {
    const pkg = link.dataset.package;
    if (pkg.includes("Combo")) {
      workCategory.value = "Simple Work + New Decoration";
    } else if (pkg.includes("New")) {
      workCategory.value = "New Decoration";
    } else {
      workCategory.value = "Simple Work";
    }
    projectNotes.value = `Interested in the "${pkg}" package. Please share available consultation dates.`;
  });
});

// Design Modal
const modal = document.getElementById("designModal");
const modalImg = document.getElementById("modalImg");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalDesc = document.getElementById("modalDesc");
const modalTimeline = document.getElementById("modalTimeline");
const modalClose = document.getElementById("modalClose");
const modalRequestBtn = document.getElementById("modalRequestBtn");

let currentModalStyle = "";
let currentModalTag = "";

document.querySelectorAll(".open-modal-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const card = btn.closest(".design-card");
    const img = card.querySelector("img");
    currentModalStyle = card.dataset.title;
    currentModalTag = card.dataset.tag;

    modalImg.src = img.src;
    modalImg.alt = img.alt;
    modalTag.textContent = currentModalTag;
    modalTitle.textContent = currentModalStyle;
    modalDesc.textContent = card.dataset.desc;
    modalTimeline.textContent = card.dataset.timeline;

    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
  });
});

function closeModal() {
  modal.hidden = true;
  modal.setAttribute("aria-hidden", "true");
}

modalClose.addEventListener("click", closeModal);
modal.addEventListener("click", (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !modal.hidden) closeModal();
});

modalRequestBtn.addEventListener("click", () => {
  workCategory.value = currentModalTag;
  projectNotes.value = `I would like a similar look to "${currentModalStyle}" (${currentModalTag}).`;
  closeModal();
  document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
  projectNotes.focus();
});

// Contact Form Submission Feedback
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = document.getElementById("fullName").value.trim();
  formStatus.textContent = `Thank you, ${name || "friend"}! Your inquiry for ${workCategory.value} has been noted. We will reach out shortly.`;
  contactForm.reset();
});

// Footer Year
document.getElementById("year").textContent = new Date().getFullYear();
