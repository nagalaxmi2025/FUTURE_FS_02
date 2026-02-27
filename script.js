let leads = JSON.parse(localStorage.getItem("leads")) || [];

// ADD LEAD
function addLead() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let source = document.getElementById("source").value;
    let status = document.getElementById("status").value;
    let notes = document.getElementById("notes").value;

    if (name === "" || email === "") {
        alert("Please fill required fields!");
        return;
    }

    let lead = { name, email, source, status, notes };
    leads.push(lead);

    localStorage.setItem("leads", JSON.stringify(leads));

    displayLeads();
    clearFields();
}

// DISPLAY + SEARCH + FILTER
function displayLeads() {
    let table = document.getElementById("leadTable");
    let search = document.getElementById("search").value.toLowerCase();
    let filter = document.getElementById("filter").value;

    table.innerHTML = "";

    let filteredLeads = leads.filter(lead => {
        let matchesSearch = lead.name.toLowerCase().includes(search);
        let matchesFilter = filter === "All" || lead.status === filter;
        return matchesSearch && matchesFilter;
    });

    filteredLeads.forEach((lead, index) => {
        table.innerHTML += `
        <tr>
            <td>${lead.name}</td>
            <td>${lead.email}</td>
            <td>${lead.source}</td>
            <td>${lead.status}</td>
            <td>${lead.notes}</td>
            <td>
                <button onclick="deleteLead(${index})">Delete</button>
            </td>
        </tr>`;
    });

    updateStats();
}

// DELETE LEAD
function deleteLead(index) {
    leads.splice(index, 1);
    localStorage.setItem("leads", JSON.stringify(leads));
    displayLeads();
}

// CLEAR FORM
function clearFields() {
    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
    document.getElementById("source").value = "";
    document.getElementById("notes").value = "";
    document.getElementById("status").value = "New";
}

// DASHBOARD STATS
function updateStats() {
    document.getElementById("total").innerText = leads.length;
    document.getElementById("newCount").innerText =
        leads.filter(l => l.status === "New").length;
    document.getElementById("contactedCount").innerText =
        leads.filter(l => l.status === "Contacted").length;
    document.getElementById("convertedCount").innerText =
        leads.filter(l => l.status === "Converted").length;
}

// EXPORT CSV
function exportCSV() {
    if (leads.length === 0) {
        alert("No data to export");
        return;
    }

    let csv = "Name,Email,Source,Status,Notes\n";
    leads.forEach(l => {
        csv += `${l.name},${l.email},${l.source},${l.status},${l.notes}\n`;
    });

    let blob = new Blob([csv], { type: "text/csv" });
    let url = URL.createObjectURL(blob);

    let a = document.createElement("a");
    a.href = url;
    a.download = "leads.csv";
    a.click();
}

// CLEAR ALL
function clearAll() {
    if (confirm("Are you sure you want to delete all leads?")) {
        leads = [];
        localStorage.removeItem("leads");
        displayLeads();
    }
}

displayLeads();