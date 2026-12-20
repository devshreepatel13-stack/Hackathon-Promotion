
const hackathonData = {

    "Green Future": {
        description: "Green Future is an environmental hackathon focused on protecting our planet through technology.",
        problem: "Climate change, pollution and waste management.",
        objective: "Create innovative solutions for a clean and sustainable environment.",
        tasks: "Build a waste management app, pollution monitoring system or carbon footprint calculator.",
        date: "12 January 2027 | 10:00 AM",
        duration: "24 Hours"
    },

    "HealthSpark": {
        description: "HealthSpark focuses on improving healthcare using modern technology.",
        problem: "Healthcare access and medicine reminders.",
        objective: "Make healthcare services easier and more accessible.",
        tasks: "Build a medicine reminder app, health monitoring system or online doctor consultation platform.",
        date: "24 January 2027 | 9:00 AM",
        duration: "36 Hours"
    },

    "FinTech Future": {
        description: "FinTech Future focuses on digital finance and smart money management.",
        problem: "Digital payments and student budgeting.",
        objective: "Help students manage their money and improve financial awareness.",
        tasks: "Build an expense tracker, budgeting app or savings planner.",
        date: "7 February 2027 | 11:00 AM",
        duration: "24 Hours"
    },

    "CyberShield": {
        description: "CyberShield focuses on improving cybersecurity and online safety.",
        problem: "Cybercrime, phishing and online security.",
        objective: "Protect people from digital threats.",
        tasks: "Build a phishing awareness tool, suspicious link checker or cybercrime reporting platform.",
        date: "20 February 2027 | 6:00 PM",
        duration: "48 Hours"
    },

    "AgriNext": {
        description: "AgriNext focuses on improving agriculture through technology.",
        problem: "Farmers, crop management and irrigation.",
        objective: "Help farmers improve productivity and save water.",
        tasks: "Build a smart irrigation app, crop monitoring system or farming information platform.",
        date: "6 March 2027 | 8:30 AM",
        duration: "30 Hours"
    },

    "LearnLab": {
        description: "LearnLab focuses on making education smarter and more accessible.",
        problem: "Online education and smart learning.",
        objective: "Improve the learning experience of students.",
        tasks: "Build an online learning platform, quiz app or AI study assistant.",
        date: "20 March 2027 | 9:30 AM",
        duration: "36 Hours"
    }

};


// SHOW SLIDES

function showSlide(slideId, clickedElement) {

    document.querySelectorAll('.slide').forEach(slide => {
        slide.classList.remove('active');
    });

    const section = document.getElementById(slideId);

    if (section) {
        section.classList.add('active');
    }

    document.querySelectorAll('.navbar ul li a').forEach(link => {
        link.classList.remove('active-link');
    });

    if (clickedElement) {
        clickedElement.classList.add('active-link');
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
}


// VIEW DETAILS

function showDetails(name) {

    const data = hackathonData[name];

    if (!data) {
        alert("Hackathon details not found!");
        return;
    }

    document.getElementById("detailTitle").innerText = name;

    document.getElementById("detailDescription").innerText = data.description;

    document.getElementById("detailProblem").innerText = data.problem;

    document.getElementById("detailObjective").innerText = data.objective;

    document.getElementById("detailTasks").innerText = data.tasks;

    document.getElementById("detailDate").innerText = "Date: " + data.date;

    document.getElementById("detailDuration").innerText = "Duration: " + data.duration;

    document.getElementById("trackSelect").value = name;

    showSlide("hackathon-details", null);
}


// REGISTER BUTTON

function registerForHackathon() {
    showSlide("register", null);
}


// REGISTRATION FORM

document.addEventListener("DOMContentLoaded", function() {

    const form = document.getElementById("registrationForm");

    if (form) {

        form.addEventListener("submit", function(e) {

            e.preventDefault();

            const name = document.getElementById("userName").value;

            const track = document.getElementById("trackSelect").value;

            document.getElementById("message").innerText =
                "Congratulations " + name +
                "! Your registration for " + track +
                " has been submitted successfully.";

            form.reset();

        });

    }

});
