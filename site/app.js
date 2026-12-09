const services = [
{
  name: "Employee Portal",
  status: "Operational",
  update: "Sign-in and navigation are working normally."
},
{
  name: "Payments API",
  status: "Degraded",
  update: "Payment confirmations may take longer than usual."
},
{
  name: "Notification Service",
  status: "Outage",
  update: "Email notifications are temporarily unavailable."
}
];

const tableBody =
document.getElementById("serviceTableBody");

function renderServices(filter = "All") {

  tableBody.innerHTML = "";

  const filtered =
  filter === "All"
  ? services
  : services.filter(
      service => service.status === filter
    );

  filtered.forEach(service => {

    tableBody.innerHTML += `
      <tr>
        <td>${service.name}</td>

        <td>
          <span class="badge ${service.status.toLowerCase()}">
            ${service.status}
          </span>
        </td>

        <td>${service.update}</td>
      </tr>
    `;
  });
}

renderServices();

document
.getElementById("statusFilter")
.addEventListener("change", function() {

  renderServices(this.value);

});

document
.getElementById("incident-form")
.addEventListener("submit", function(e){

  e.preventDefault();

  const service =
  document.getElementById("serviceSelect").value;

  const summary =
  document.getElementById("summary")
  .value
  .trim();

  const serviceError =
  document.getElementById("serviceError");

  const summaryError =
  document.getElementById("summaryError");

  const success =
  document.getElementById("successMessage");

  serviceError.textContent = "";
  summaryError.textContent = "";
  success.textContent = "";

  let valid = true;

  if(service === ""){

    serviceError.textContent =
    "Please select a service.";

    valid = false;
  }

  if(summary.length < 10 ||
     summary.length > 120){

    summaryError.textContent =
    "Incident summary must be between 10 and 120 characters.";

    valid = false;
  }

  if(valid){

    success.textContent =
    `Demo report accepted for ${service}.`;

  }

});