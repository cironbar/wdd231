const results = document.querySelector("#results");
const params = new URLSearchParams(window.location.search);

results.innerHTML = `
  <p><strong>First Name:</strong> ${params.get("firstName")}</p>
  <p><strong>Last Name:</strong> ${params.get("lastName")}</p>
  <p><strong>Email:</strong> ${params.get("email")}</p>
  <p><strong>Phone:</strong> ${params.get("phone")}</p>
  <p><strong>Business Name:</strong> ${params.get("business")}</p>
  <p><strong>Date Submitted:</strong> ${params.get("timestamp")}</p>
`;
