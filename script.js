
// Student Data Array
const students = [
    {
        id: "ST001",
        name: "Ali Ahmed",
        email: "ali@gmail.com",
        course: "Computer Science",
        image: "https://i.pravatar.cc/150?img=11",
        status: "Active"
    },
    {
        id: "ST002",
        name: "Sara Khan",
        email: "sara@gmail.com",
        course: "Software Engineering",
        image: "https://i.pravatar.cc/150?img=47",
        status: "Active"
    },
    {
        id: "ST003",
        name: "Usman Malik",
        email: "usman@gmail.com",
        course: "Information Technology",
        image: "https://i.pravatar.cc/150?img=12",
        status: "Inactive"
    },
    {
        id: "ST004",
        name: "Ayesha Noor",
        email: "ayesha@gmail.com",
        course: "Business Administration",
        image: "https://i.pravatar.cc/150?img=44",
        status: "Active"
    },
    {
        id: "ST005",
        name: "Hassan Raza",
        email: "hassan@gmail.com",
        course: "Computer Science",
        image: "https://i.pravatar.cc/150?img=13",
        status: "Active"
    },
    {
        id: "ST006",
        name: "Fatima Ali",
        email: "fatima@gmail.com",
        course: "Graphic Design",
        image: "https://i.pravatar.cc/150?img=45",
        status: "Inactive"
    },
    {
        id: "ST007",
        name: "Ahmed Bilal",
        email: "ahmed@gmail.com",
        course: "Software Engineering",
        image: "https://i.pravatar.cc/150?img=14",
        status: "Active"
    },
    {
        id: "ST008",
        name: "Zainab Sheikh",
        email: "zainab@gmail.com",
        course: "Computer Science",
        image: "https://i.pravatar.cc/150?img=46",
        status: "Active"
    },
    {
        id: "ST009",
        name: "Hamza Tariq",
        email: "hamza@gmail.com",
        course: "Information Technology",
        image: "https://i.pravatar.cc/150?img=15",
        status: "Inactive"
    },
    {
        id: "ST010",
        name: "Mariam Iqbal",
        email: "mariam@gmail.com",
        course: "Business Administration",
        image: "https://i.pravatar.cc/150?img=48",
        status: "Active"
    },
    {
        id: "ST011",
        name: "Bilal Hussain",
        email: "bilal@gmail.com",
        course: "Computer Science",
        image: "https://i.pravatar.cc/150?img=16",
        status: "Active"
    },
    {
        id: "ST012",
        name: "Hira Shah",
        email: "hira@gmail.com",
        course: "Graphic Design",
        image: "https://i.pravatar.cc/150?img=49",
        status: "Inactive"
    },
    {
        id: "ST013",
        name: "Danish Akram",
        email: "danish@gmail.com",
        course: "Software Engineering",
        image: "https://i.pravatar.cc/150?img=17",
        status: "Active"
    },
    {
        id: "ST014",
        name: "Noor Fatima",
        email: "noor@gmail.com",
        course: "Information Technology",
        image: "https://i.pravatar.cc/150?img=50",
        status: "Active"
    },
    {
        id: "ST015",
        name: "Saad Qureshi",
        email: "saad@gmail.com",
        course: "Computer Science",
        image: "https://i.pravatar.cc/150?img=18",
        status: "Inactive"
    },
    {
        id: "ST016",
        name: "Laiba Aslam",
        email: "laiba@gmail.com",
        course: "Business Administration",
        image: "https://i.pravatar.cc/150?img=51",
        status: "Active"
    },
    {
        id: "ST017",
        name: "Omar Farooq",
        email: "omar@gmail.com",
        course: "Software Engineering",
        image: "https://i.pravatar.cc/150?img=19",
        status: "Active"
    },
    {
        id: "ST018",
        name: "Iqra Ahmed",
        email: "iqra@gmail.com",
        course: "Graphic Design",
        image: "https://i.pravatar.cc/150?img=52",
        status: "Inactive"
    },
    {
        id: "ST019",
        name: "Talha Javed",
        email: "talha@gmail.com",
        course: "Computer Science",
        image: "https://i.pravatar.cc/150?img=20",
        status: "Active"
    },
    {
        id: "ST020",
        name: "Eman Khalid",
        email: "eman@gmail.com",
        course: "Information Technology",
        image: "https://i.pravatar.cc/150?img=53",
        status: "Active"
    }
];

// Get HTML Elements
const studentGrid = document.getElementById("studentGrid");
const studentCount = document.getElementById("studentCount");

// Display Students Dynamically
function displayStudents() {

    studentGrid.innerHTML = "";

    students.forEach(student => {

        const card = document.createElement("div");
        card.className = "student-card";

        const statusClass =
            student.status === "Active" ? "active" : "inactive";

        card.innerHTML = `
            <img
                src="${student.image}"
                alt="${student.name}"
                class="student-img"
                loading="lazy"
            >

            <h3>${student.name}</h3>

            <p class="student-id">
                Student ID: ${student.id}
            </p>

            <p class="student-info">
                <strong>Email:</strong><br>
                ${student.email}
            </p>

            <p class="student-info">
                <strong>Department:</strong><br>
                ${student.course}
            </p>

            <span class="status ${statusClass}">
                ${student.status}
            </span>
        `;

        studentGrid.appendChild(card);
    });

    studentCount.textContent =
        `Total Students: ${students.length}`;
}

// Mobile Navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("show");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close Menu After Clicking a Link
document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("show");
        menuToggle.textContent = "☰";
        menuToggle.setAttribute("aria-expanded", "false");

    });

});

// Run Function
displayStudents();
