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

const tableBody =
document.getElementById("serviceTableBody");

function renderServices(){

const filter =
document.getElementById("statusFilter").value;

const search =
document.getElementById("searchBox")
.value
.toLowerCase();

tableBody.innerHTML = "";

const filtered = services.filter(service => {

const statusMatch =
filter === "All" ||
service.status === filter;

const searchMatch =
service.name
.toLowerCase()
.includes(search);

return statusMatch && searchMatch;
});

const emptyState =
document.getElementById("empty-state");

if(filtered.length === 0){
emptyState.style.display = "block";
}else{
emptyState.style.display = "none";
}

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
.addEventListener("change", renderServices);

document
.getElementById("searchBox")
.addEventListener("input", renderServices);

const summaryBox =
document.getElementById("summary");

summaryBox.addEventListener("input", () => {

document.getElementById("charCount")
.textContent =
summaryBox.value.length;

});

document.getElementById(
"lastUpdated"
).textContent =
new Date().toLocaleString();

document
.getElementById("incident-form")
.addEventListener("submit", function(e){

e.preventDefault();

const service =
document.getElementById("serviceSelect")
.value;

const summary =
summaryBox.value.trim();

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

this.reset();

document.getElementById(
"charCount"
).textContent = "0";
}
});