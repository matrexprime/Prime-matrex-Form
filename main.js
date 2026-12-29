const jobForm = document.getElementById("jobForm");
const formContainer = document.getElementById("formContainer");
const successMsg = document.getElementById("successMsg");
const applicantName = document.getElementById("applicantName");
const termsLink = document.getElementById("termsLink");

// Terms & Conditions click alert
termsLink.addEventListener("click", function (e) {
  e.preventDefault();
  alert(
    "All submitted information must be accurate and will only be used for recruitment purposes.",
  );
});

// Handle form submission
jobForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const firstName = document.getElementById("firstName").value.trim();
  applicantName.textContent = firstName;

  formContainer.style.display = "none";
  successMsg.style.display = "block";
});
