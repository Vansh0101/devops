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

const tableBody = document.getElementById("serviceTableBody");
const filter = document.getElementById("statusFilter");

function renderServices(selectedStatus = "All") {

    tableBody.innerHTML = "";

    const filtered =
        selectedStatus === "All"
        ? services
        : services.filter(
            service => service.status === selectedStatus
        );

    filtered.forEach(service => {

        const row = document.createElement("tr");

        row.innerHTML = `
            <td>${service.name}</td>
            <td>
                <span class="badge ${service.status.toLowerCase()}">
                    ${service.status}
                </span>
            </td>
            <td>${service.update}</td>
        `;

        tableBody.appendChild(row);
    });
}

filter.addEventListener("change", () => {
    renderServices(filter.value);
});

renderServices();

const form = document.getElementById("incidentForm");

form.addEventListener("submit", function(e){

    e.preventDefault();

    const service =
        document.getElementById("serviceSelect").value;

    const summary =
        document.getElementById("summary").value.trim();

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

    if(summary.length < 10 || summary.length > 120){
        summaryError.textContent =
            "Incident summary must be between 10 and 120 characters.";
        valid = false;
    }

    if(valid){

        success.textContent =
        `Demo report accepted for ${service}.`;

        form.reset();
    }
});