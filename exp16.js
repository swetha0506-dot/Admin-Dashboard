const contentArea = document.getElementById("contentArea");
const pageTitle = document.getElementById("pageTitle");

function loadDashboard(){
    pageTitle.innerText="Dashboard Overview";
    contentArea.innerHTML = `
        <div class="cards">
            <div class="card"><h3>12</h3><p>Active Projects</p></div>
            <div class="card"><h3>48</h3><p>Tasks Pending</p></div>
            <div class="card"><h3>7</h3><p>Team Members</p></div>
            <div class="card"><h3>5</h3><p>Completed Milestones</p></div>
        </div>

        <div class="tableBox">
            <h2>Recent Tasks</h2>
            <table>
                <tr><th>Task</th><th>Assigned To</th><th>Status</th></tr>
                <tr><td>Design UI</td><td>Swetha</td><td>In Progress</td></tr>
                <tr><td>Setup Backend</td><td>Nithya</td><td>Pending</td></tr>
                <tr><td>Testing</td><td>Yakshitha</td><td>Completed</td></tr>
            </table>
        </div>
    `;
}

function loadTeam(){
    pageTitle.innerText="Team Members";
    contentArea.innerHTML = `
        <div class="tableBox">
            <h2>Team</h2>
            <table>
                <tr><th>Name</th><th>Role</th><th>Status</th></tr>
                <tr><td>Swetha</td><td>UI Designer</td><td>Active</td></tr>
                <tr><td>Nithya</td><td>Backend Dev</td><td>Active</td></tr>
                <tr><td>Yakshitha</td><td>QA Tester</td><td>Inactive</td></tr>
            </table>
        </div>
    `;
}

function loadTasks(){
    pageTitle.innerText="Tasks";
    contentArea.innerHTML = `
        <div class="tableBox">
            <h2>Project Tasks</h2>
            <table>
                <tr><th>Task</th><th>Project</th><th>Status</th></tr>
                <tr><td>Design Homepage</td><td>Website Revamp</td><td>In Progress</td></tr>
                <tr><td>API Integration</td><td>Mobile App</td><td>Pending</td></tr>
                <tr><td>Bug Fixes</td><td>Admin Panel</td><td>Completed</td></tr>
            </table>
        </div>
    `;
}

function loadProjects(){
    pageTitle.innerText="Projects";
    contentArea.innerHTML = `
        <div class="cards">
            <div class="card"><h3>Website Revamp</h3><p>Ongoing</p></div>
            <div class="card"><h3>Mobile App</h3><p>Planning</p></div>
            <div class="card"><h3>Admin Panel</h3><p>Testing</p></div>
        </div>
    `;
}

function loadSettings(){
    pageTitle.innerText="Settings";
    contentArea.innerHTML = "<h2>Dashboard Configuration & Preferences</h2>";
}

// Load dashboard on page load
loadDashboard();
