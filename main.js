let assignments = JSON.parse(localStorage.getItem("assignments")) || [];

function showUser() {
    document.getElementById("userDashboard").classList.add("active");
    document.getElementById("adminDashboard").classList.remove("active");
}

function showAdmin() {
    document.getElementById("adminDashboard").classList.add("active");
    document.getElementById("userDashboard").classList.remove("active");
}

function adminLogin() {
    let password = prompt("Enter Admin Password");

    if (password === "Olulove1" || password === "Ayomide@20" || password === "Vanessa1") {
        showAdmin();
    } else {
        alert("Access Denied!");
    }
}

function uploadAssignment() {
    let fileInput = document.getElementById("fileInput");
    let description = document.getElementById("description").value;
    let dueDate = document.getElementById("dueDate").value;

    if (!fileInput.files[0] || !description || !dueDate) {
        alert("Fill all fields");
        return;
    }

    let reader = new FileReader();
    reader.onload = function(e) {
        let newAssignment = {
            fileName: fileInput.files[0].name,
            fileData: e.target.result,
            description: description,
            dueDate: dueDate
        };

        assignments.push(newAssignment);
        localStorage.setItem("assignments", JSON.stringify(assignments));
        displayAssignments();
    };

    reader.readAsDataURL(fileInput.files[0]);
}

function displayAssignments() {
    let userList = document.getElementById("assignmentList");
    let adminList = document.getElementById("adminAssignmentList");

    userList.innerHTML = "";
    adminList.innerHTML = "";

    assignments.forEach((item, index) => {
        // USER VIEW
        let userCard = `
            <div class="assignment-card">
                <h3>${item.fileName}</h3>
                <p>${item.description}</p>
                <p>Due: ${item.dueDate}</p>
                <a href="${item.fileData}" download="${item.fileName}">
                    <button>Download</button>
                </a>
            </div>
        `;

        // ADMIN VIEW
        let adminCard = `
            <div class="assignment-card">
                <h3>${item.fileName}</h3>
                <p>${item.description}</p>
                <p>Due: ${item.dueDate}</p>
                <button onclick="deleteAssignment(${index})">Delete</button>
            </div>
        `;

        userList.innerHTML += userCard;
        adminList.innerHTML += adminCard;
    });
}

function deleteAssignment(index) {
    assignments.splice(index, 1);
    localStorage.setItem("assignments", JSON.stringify(assignments));
    displayAssignments();
}

displayAssignments();