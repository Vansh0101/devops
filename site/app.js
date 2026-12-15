// RELEASE V2 SERVICE DATA

const services = [
    {
        name: "Employee Portal",
        status: "Operational",
        update: "Sign-in and navigation are working normally."
    },
    {
        name: "Payments API",
        status: "Operational",
        update: "Payment confirmations are back to normal."
    },
    {
        name: "Notification Service",
        status: "Outage",
        update: "Email notifications are temporarily unavailable."
    }
];


// GET HTML ELEMENTS

const tableBody = document.getElementById("serviceTableBody");

const statusFilter = document.getElementById("statusFilter");

const emptyState = document.getElementById("empty-state");


// UPDATE STATUS COUNTS

function updateCounts() {

    document.getElementById("operationalCount").textContent =
        services.filter(service =>
            service.status === "Operational"
        ).length;

    document.getElementById("degradedCount").textContent =
        services.filter(service =>
            service.status === "Degraded"
        ).length;

    document.getElementById("outageCount").textContent =
        services.filter(service =>
            service.status === "Outage"
        ).length;
}


// DISPLAY SERVICES

function renderServices() {

    const selectedStatus = statusFilter.value;

    tableBody.innerHTML = "";

    const filteredServices = services.filter(service => {

        return selectedStatus === "All" ||
               service.status === selectedStatus;

    });

    // SHOW EMPTY MESSAGE IF NO SERVICES MATCH

    if (filteredServices.length === 0) {

        emptyState.hidden = false;

    } else {

        emptyState.hidden = true;

    }

    // CREATE TABLE ROWS

    filteredServices.forEach(service => {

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


// INITIAL DISPLAY

updateCounts();

renderServices();


// FILTER EVENT

statusFilter.addEventListener("change", renderServices);


// INCIDENT FORM VALIDATION

const incidentForm = document.getElementById("incident-form");

incidentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const selectedService =
        document.getElementById("serviceSelect").value;

    const summary =
        document.getElementById("summary").value.trim();

    const serviceError =
        document.getElementById("serviceError");

    const summaryError =
        document.getElementById("summaryError");

    const successMessage =
        document.getElementById("successMessage");


    // CLEAR PREVIOUS MESSAGES

    serviceError.textContent = "";

    summaryError.textContent = "";

    successMessage.textContent = "";


    let isValid = true;


    // SERVICE VALIDATION

    if (selectedService === "") {

        serviceError.textContent =
            "Please select a service.";

        isValid = false;

    }


    // SUMMARY VALIDATION

    if (summary.length < 10 || summary.length > 120) {

        summaryError.textContent =
            "Incident summary must be between 10 and 120 characters.";

        isValid = false;

    }


    // SUCCESS MESSAGE

    if (isValid) {

        successMessage.textContent =
            `Demo report accepted for ${selectedService}.`;

    }

});