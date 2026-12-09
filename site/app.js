const services = [
{
name:"Employee Portal",
status:"Operational",
update:"Sign-in and navigation are working normally."
},
{
name:"Payments API",
status:"Degraded",
update:"Payment confirmations may take longer than usual."
},
{
name:"Notification Service",
status:"Outage",
update:"Email notifications are temporarily unavailable."
}
];

const tableBody =
document.getElementById("serviceTableBody");

function renderServices(){

const filter =
document.getElementById("statusFilter").value;

const search =
document.getElementById("searchBox")
.value.toLowerCase();

tableBody.innerHTML = "";

const filtered = services.filter(service => {

const statusMatch =
filter === "All" ||
service.status === filter;

const searchMatch =
service.name.toLowerCase()
.includes(search);

return statusMatch && searchMatch;
});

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

const summary =
document.getElementById("summary");

summary.addEventListener("input", () => {

document.getElementById("charCount")
.textContent =
summary.value.length;

});

document.getElementById("lastUpdated")
.textContent =
new Date().toLocaleString();

document
.getElementById("incidentForm")
.addEventListener("submit", function(e){

e.preventDefault();

const service =
document.getElementById("serviceSelect")
.value;

const summaryText =
summary.value.trim();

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

if(summaryText.length < 10 ||
summaryText.length > 120){

summaryError.textContent =
"Summary must contain 10 to 120 characters.";
valid = false;
}

if(valid){

success.textContent =
`✅ Demo report accepted for ${service}`;

this.reset();

document.getElementById(
"charCount"
).textContent = "0";
}
});