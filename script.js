
window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.style.opacity = "0";
        loader.style.transition = "opacity 1s";

        setTimeout(() => {
            loader.style.display = "none";
        }, 1000);

    }, 2000);

});


const scrollBtn = document.getElementById("scrollBtn");
gsap.registerPlugin(ScrollTrigger);

const batContainer = document.getElementById("bat-transition");

function launchBats() {
    const sound = document.getElementById("batSound");
    sound.currentTime = 0;
    sound.play();

    for (let i = 0; i < 60; i++) {

        let bat = document.createElement("img");

        bat.src = "assets/bats.png";
        bat.classList.add("bat");

        bat.style.top = Math.random() * 100 + "vh";

        let size = 50 + Math.random() * 100;
        bat.style.width = size + "px";

        bat.style.animationDuration = (1 + Math.random() * 0.5) + "s";

        bat.style.animationDelay = Math.random() * 1 + "s";

        batContainer.appendChild(bat);

        setTimeout(() => {

            bat.remove();

        }, 2000);

    }

}


/* SCROLL TRIGGER */

ScrollTrigger.create({

    trigger: ".page2",
    start: "top center",
    onEnter: () => {

        launchBats();

    },

    onLeaveBack: () => {

        launchBats();

    }

});
const commands = [
    "help",
    "about",
    "skills",
    "education",
    "projects",
    "contact",
    "clear"
]
let history = []
let historyIndex = -1
const projects = {

    1: {
        title: "Gym Management System",
        description: "A web application to manage gym members, trainers, and membership plans.",
        tech: "PHP, MySQL, JavaScript, Bootstrap",

        learning: [
            "Backend CRUD operations",
            "Database schema design",
            "Authentication system"
        ],

        repo: "I forget to commit...",
        live: "......................"
    },

    2: {
        title: "Wallpaper Downloader",
        description: "A website to download wallpapers.",
        tech: "React, Tailwind CSS",

        learning: [
            "React",
            "API Integration",
            "User interface design"
        ],

        repo: "https://github.com/kiran10benny/wallpaper-hub",
        live: "https://wallpaper-hub-chi.vercel.app/"
    },

    3: {
        title: "The Batman Portfolio",
        description: "A personal portfolio website based on Batman.",
        tech: "HTML, CSS, JavaScript",

        learning: [
            "Animations",
            "GSAP",
            "ScrollTrigger"
        ],

        repo: "will be there",
        live: "I think you are scrolling through this....."
    }

}
const input = document.getElementById("terminal-input")

window.addEventListener("load", () => {
    input.focus()
})

const output = document.getElementById("terminal-output")

let stage = "level"
let answer = null

input.addEventListener("keydown", function (e) {

    if (e.key === "Enter") {

        let value = input.value.trim()

        if (value === "") return

        history.push(value)        // store command
        historyIndex = history.length  // move pointer to latest

        print("> " + value)

        input.value = ""

        handleInput(value)

    }

    else if (e.key === "ArrowUp") {

        e.preventDefault()

        if (historyIndex > 0) {
            historyIndex--
            input.value = history[historyIndex]
        }

    }

    else if (e.key === "ArrowDown") {

        e.preventDefault()

        if (historyIndex < history.length - 1) {
            historyIndex++
            input.value = history[historyIndex]
        } else {
            historyIndex = history.length
            input.value = ""
        }

    }

})
function handleInput(value) {

    if (stage === "level") {

        selectLevel(value)

    }

    else if (stage === "question") {

        checkAnswer(value)

    }
    else if (stage === "terminal") {
        runCommand(value)
    }

}
function selectLevel(level) {

    if (level === "1") {

        generateEasy()

    }

    else if (level === "2") {

        generateMedium()

    }

    else if (level === "3") {

        generateHard()

    }

    else {

        print("Invalid level. Choose 1, 2 or 3.")

    }

}
function generateEasy() {

    let a = Math.floor(Math.random() * 10)
    let b = Math.floor(Math.random() * 10)

    answer = a + b

    print("Solve:")
    print(a + " + " + b + " = ?")

    stage = "question"

}
function generateMedium() {

    let x = Math.floor(Math.random() * 10) + 1
    let b = Math.floor(Math.random() * 10)

    answer = x

    print("Solve:")
    print("x + " + b + " = " + (x + b))

    stage = "question"

}
function generateHard() {

    answer = 2

    print("Solve:")
    print("log10(100) = ?")

    stage = "question"

}
function checkAnswer(value) {

    if (Number(value) === answer) {

        print("ACCESS GRANTED")
        print("Welcome to Batcomputer")
        print("Type 'help' to see available commands")
        playAccessSound()

        document.querySelector(".status").innerText = "ACCESS LEVEL: AUTHORIZED"

        stage = "terminal"

    } else {

        print("Access Denied")
        print("Intruder detected")

        playBatmanDialogue()

        setTimeout(glitchTerminal, 5500)

        setTimeout(resetTerminal, 7000)

    }

}
function playAccessSound() {

    const sound = document.getElementById("accessSound")
    sound.currentTime = 0
    sound.play()

}
function playBatmanDialogue() {

    const audio = document.getElementById("batmanVoice")

    audio.currentTime = 0
    audio.play()

    setTimeout(() => {
        print('<span class="batman-line">I am vengeance</span>')
    }, 800)

    setTimeout(() => {
        print('<span class="batman-line">I am the night</span>')
    }, 2500)

    setTimeout(() => {
        print('<span class="batman-line">I am Batman!</span>')
    }, 4200)

}
function showProject(id) {

    let p = projects[id]

    if (!p) {
        print("Project not found")
        return
    }

    print("PROJECT FILE OPENED")
    print("---------------------")
    print("")
    print("Title: " + p.title)
    print("")
    print("Description:")
    print(p.description)
    print("")
    print("Technologies:")
    print(p.tech)
    print("")
    print("What I Learned:")

    p.learning.forEach(item => {
        print("• " + item)
    })

    print("")

    print(`Repository: <a href="${p.repo}" target="_blank">${p.repo}</a>`)

    if (p.live) {
        print(`Live Demo: <a href="${p.live}" target="_blank">${p.live}</a>`)
    }

}
function runCommand(cmd) {

    cmd = cmd.toLowerCase()

    if (cmd === "help") {

        print("Available Commands:")
        print("about")
        print("skills")
        print("education")
        print("experience")
        print("projects")
        print("links")
        print("clear")

    }

    else if (cmd === "about") {

        print("Kiran Benny")
        print("Developer | Problem Solver")
        print("Building creative web experiences")
        print("Always learning. Always improving.")

    }

    else if (cmd === "skills") {

        print("HTML")
        print("CSS")
        print("JavaScript")
        print("React")
        print("PHP")
        print("MySQL")
        print("and more ......")

    }

    else if (cmd === "education") {

        print("Completed Bachelor of computer Application (2023 - 2025) ")
        print("----> From NSS college Rajakumari Kerala")
        print("Pursuing Master of computer Application (2025 - 2027)")
        print("----> From Rajiv Gandhi Institute of Technology Kottayam Kerala,Government Engineering College")

    }

    else if (cmd === "projects") {

        print("\t1 Gym Management System")
        print("\t2 Wallpaer downloader(just learing)")
        print("\t3 The Batman Portfolio :)")
        print("\t  To view the project use open <-project number->")

    }
    else if (cmd.startsWith("open")) {

        let parts = cmd.split(" ")
        let id = parts[1]

        if (!id) {
            print("Usage: open <project number>")
            return
        }

        showProject(id)

    }


    else if (cmd === "links") {

        print("Email: <a href='https://mail.google.com/mail/?view=cm&fs=1&to=kiran23benny@gmail.com' target='_blank'>Send mail</a>")
        print("GitHub: <a href='https://github.com/kiran10benny' target='_blank'>github.com/kiran10benny</a>")
        print("LinkedIn: <a href='https://linkedin.com/in/kiran-benny-06b38b27a/' target='_blank'>linkedin.com/in/kiran-benny-06b38b27a/</a>")
        print("Instagram: <a href='https://www.instagram.com/_kiran_benny__?igsh=MXVxMDAwazA4em5pcQ==' target='_blank'>_kiran_benny__</a>")

    }
    else if (cmd === "experience") {
        print("Nothing Yet  :(")
    }
    else if (cmd === "joker") {
        playJokerSound()
    }

    else if (cmd === "clear") {
        output.innerHTML = ""
    }

    else {

        print("Command not found. Type 'help'")

    }

}

function playJokerSound() {
    const sound = document.getElementById("jokerSound")
    sound.currentTime = 0
    sound.play()
}
function glitchTerminal() {

    const terminal = document.querySelector(".terminal-window")

    terminal.classList.add("glitch")

    setTimeout(() => {
        terminal.classList.remove("glitch")
    }, 1200)

}
function resetTerminal() {

    stage = "level"
    answer = null

    output.innerHTML = ""
    document.querySelector(".terminal-window").classList.remove("glitch")
    print("BATCOMPUTER SECURITY CHECK")
    print("Select difficulty level:")
    print("1 → Easy")
    print("2 → Medium")
    print("3 → Hard")
    terminal.classList.remove("glitch")

}
function print(text) {

    output.innerHTML += "<p>" + text + "</p>"

    output.scrollTop = output.scrollHeight

}
function scrollToSection(sectionId) {

    document.getElementById(sectionId).scrollIntoView({
        behavior: "smooth"
    });

}

/* CONTACT FORM HANDLING */
document.getElementById('contactForm')?.addEventListener('submit', function(e) {
    e.preventDefault();

    const btn = document.getElementById('summonBtn');
    const status = document.getElementById('formStatus');
    const spotlight = document.getElementById('spotlightContainer');
    const formData = new FormData(this);

    btn.textContent = "SENDING...";
    status.textContent = "";

    fetch("https://formsubmit.co/ajax/kiran23benny@gmail.com", {
        method: "POST",
        headers: { 
            'Accept': 'application/json'
        },
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success || data.success === "true") {
            btn.textContent = "SIGNAL SENT!";
            status.textContent = "The Bat-Signal has been lit. Help is on the way.";
            spotlight.classList.add('active');
            
            // Play Bat sound
            const sound = document.getElementById("batSound");
            if (sound) {
                sound.currentTime = 0;
                sound.play().catch(e => console.log("Audio play failed", e));
            }

            this.reset();
            
            setTimeout(() => {
                spotlight.classList.remove('active');
                btn.textContent = "LIGHT IT UP";
                status.textContent = "";
            }, 6000);
        } else {
            throw new Error('Failed to send');
        }
    })
    .catch(error => {
        btn.textContent = "LIGHT IT UP";
        status.textContent = "Interference detected. Signal failed to send.";
        console.error('Error:', error);
    });
});

/* HAMBURGER MENU HANDLING */
const hamburger = document.getElementById("hamburger");
const navButtons = document.getElementById("navButtons");

if (hamburger && navButtons) {
    hamburger.addEventListener("click", () => {
        hamburger.classList.toggle("active");
        navButtons.classList.toggle("active");
    });

    // Close menu when a link is clicked
    const links = navButtons.querySelectorAll("button");
    links.forEach(link => {
        link.addEventListener("click", () => {
            hamburger.classList.remove("active");
            navButtons.classList.remove("active");
        });
    });
}