//DYNAMICALLY CREATE NAVIGATION LINKS
const pages = [
    {
        name: "Home",
        url: "index.html",
    },
    {
        name: "FAQ",
        url: "FAQ.html",
    },
    {
        name: "Book A Room",
        url: "roombooking.html"
    },
    {
        name: "Reference",
        url: "reference.html"
    },
];

const navigation_container = document.getElementById("pages");
pages.forEach((page) => {
    const link = document.createElement("li");
    link.innerHTML = `<a class="nav-option" href="${page.url}">${page.name}</a>`
    navigation_container.appendChild(link);
});


//DYNAMICALLY CREATE SOCIAL MEDIA ICONS
const socials = [
    {
        name: "Facebook",
        url: "https://www.facebook.com/UniversityOfHouston/",
        color: "#C8102E",
        svgPath: "M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c5.05-.5 9-4.76 9-9.95"
    },
    {
        name: "Instagram",
        url: "https://instagram.com/universityofhouston",
        color: "#C8102E",
        svgPath: "M7.8 2h8.4C19.4 2 22 4.6 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8C4.6 22 2 19.4 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2m-.2 2A3.6 3.6 0 0 0 4 7.6v8.8C4 18.39 5.61 20 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6C20 5.61 18.39 4 16.4 4zm9.65 1.5a1.25 1.25 0 0 1 1.25 1.25A1.25 1.25 0 0 1 17.25 8A1.25 1.25 0 0 1 16 6.75a1.25 1.25 0 0 1 1.25-1.25M12 7a5 5 0 0 1 5 5a5 5 0 0 1-5 5a5 5 0 0 1-5-5a5 5 0 0 1 5-5m0 2a3 3 0 0 0-3 3a3 3 0 0 0 3 3a3 3 0 0 0 3-3a3 3 0 0 0-3-3"
    },
    {
        name: "LinkedIn",
        url: "https://www.linkedin.com/company/university-of-houston",
        color: "#C8102E",
        svgPath: "M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93zM6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37z"
    },
    {
        name: "Threads",
        url: "https://www.threads.com/@universityofhouston",
        color: "#C8102E",
        svgPath: "M16.409 12.686C16.102 15.254 14.875 16.999 12 17c-2.051 0-3.5-1.449-3.5-3.5c0-.877.221-1.746.831-2.401C10.14 10.234 11.363 10 12.5 10q.976-.003 1.945.113C14.291 8.979 13.766 8 12.5 8c-.68 0-1.308.222-1.793.707a.999.999 0 1 1-1.414-1.414C10.169 6.417 11.268 6 12.5 6c.929 0 1.85.32 2.544.944c1.024.923 1.387 2.289 1.447 3.622c1.733.589 3.118 1.724 3.708 3.493c.204.626.306 1.282.301 1.941c0 .739-.232 1.456-.582 2.101a6.7 6.7 0 0 1-1.586 1.914C16.708 21.382 14.602 22 12.5 22c-1.179 0-2.363-.158-3.478-.548a7.7 7.7 0 0 1-2.917-1.807c-.886-.887-1.523-1.988-1.933-3.169C3.675 15.042 3.5 13.512 3.5 12c.001-2.676.482-5.619 2.402-7.629C7.63 2.567 10.079 2.001 12.5 2c3.691.001 6.411 1.707 7.914 5.095a1 1 0 1 1-1.828.81C17.405 5.244 15.397 4.001 12.5 4c-1.84 0-3.828.37-5.152 1.754C5.818 7.355 5.5 9.885 5.5 12c0 3.184.893 6.413 4.182 7.564c.903.315 1.864.436 2.818.436c1.625 0 3.284-.455 4.543-1.515c.676-.569 1.457-1.552 1.457-2.485c0-1.557-.706-2.67-2.091-3.314m-1.953-.553A13 13 0 0 0 12.5 12c-.531 0-1.316.046-1.706.464c-.253.27-.294.684-.294 1.036c0 .402.103.813.395 1.105S11.598 15 12 15c.717 0 1.433-.132 1.865-.757c.402-.581.531-1.422.591-2.11"
    },
    {
        name: "Bluesky",
        url: "https://bsky.app/profile/uh.edu",
        color: "#C8102E",
        svgPath: "M12 17.793a8 8 0 0 1-.831 1.283c-.69.859-1.628 1.524-2.769 1.524c-.58 0-1.136-.218-1.626-.516c-.543-.33-1.027-.757-1.478-1.203c-1.047-1.038-1.528-2.315-.684-3.65c.234-.368.537-.689.858-.981c-1.467-.367-2.504-1.33-2.929-2.795q-.155-.525-.358-2.787Q2 6.631 2 6.07c0-.73.155-1.495.655-2.053c.45-.502 1.087-.725 1.751-.716c.571.009 1.131.173 1.653.398c.504.221.983.496 1.428.821c1.229.892 2.277 2.04 3.218 3.224q.686.858 1.29 1.777l.005.007q.606-.922 1.295-1.784c.941-1.184 1.989-2.332 3.218-3.224q.669-.489 1.428-.821c.522-.225 1.082-.389 1.653-.398c.664-.009 1.301.214 1.751.716c.5.558.655 1.323.655 2.053q0 .544-.187 2.599q-.204 2.251-.352 2.779c-.426 1.469-1.459 2.434-2.931 2.802c.321.292.624.613.858.981c.844 1.336.363 2.612-.685 3.65c-.451.446-.934.873-1.477 1.203c-.49.298-1.046.516-1.626.516c-1.141 0-2.079-.665-2.769-1.524A8 8 0 0 1 12 17.793"
    },
    {
        name: "Twitter",
        url: "https://x.com/UHouston?lang=en",
        color: "#C8102E",
        svgPath: "m17.687 3.063l-4.996 5.711l-4.32-5.711H2.112l7.477 9.776l-7.086 8.099h3.034l5.469-6.25l4.78 6.25h6.102l-7.794-10.304l6.625-7.571zm-1.064 16.06L5.654 4.782h1.803l10.846 14.34z"
    },
    {
        name: "YouTube",
        url: "https://www.youtube.com/@UniversityOfHouston",
        color: "#C8102E",
        svgPath: "m10 15l5.19-3L10 9zm11.56-7.83c.13.47.22 1.1.28 1.9c.07.8.1 1.49.1 2.09L22 12c0 2.19-.16 3.8-.44 4.83c-.25.9-.83 1.48-1.73 1.73c-.47.13-1.33.22-2.65.28c-1.3.07-2.49.1-3.59.1L12 19c-4.19 0-6.8-.16-7.83-.44c-.9-.25-1.48-.83-1.73-1.73c-.13-.47-.22-1.1-.28-1.9c-.07-.8-.1-1.49-.1-2.09L2 12c0-2.19.16-3.8.44-4.83c.25-.9.83-1.48 1.73-1.73c.47-.13 1.33-.22 2.65-.28c1.3-.07 2.49-.1 3.59-.1L12 5c4.19 0 6.8.16 7.83.44c.9.25 1.48.83 1.73 1.73"
    }
];

const container = document.getElementById("social-medias");

socials.forEach((social) => {
    const link = document.createElement("a");
    link.href = social.url;
    link.className = "social-link";
    link.target = "_blank";
    link.setAttribute("aria-label", social.name);
    link.innerHTML = `<svg viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg"><circle class="social-media-hitbox" r="32" cx="32" cy="32"/> <path class="social-icon" fill="#C8102E" transform="translate(32 32) scale(1.9) translate(-12 -12)" d="${social.svgPath}"/></svg>`;

    container.appendChild(link);
});

//ONLY RUNS WHEN QUESTIONS EXIST
if (document.getElementById("questions")) {
    //DYNAMICALLY CREATE QUESTIONS FOR FAQ
    const questions = [
        {
            question: "Is the Student Center open to the public, or only to students, faculty, and staff?",
            answer: "Yes, everyone is welcome at the Sugar Land Student Center."
        },
        {
            question: "What are the available dining options?",
            answer: "The Sugar Land Student Center features a wide varitey of dining options such as Pizza Hut or Chickfila."
        },
        {
            question: "Are there quiet study areas, and do I need to reserve them?",
            answer: "There are options for single and group study rooms that need to be reserved in advanced. Visit the Room booking page for more information."
        },
        {
            question: "Is there a game room, recreation area, or wellness space?",
            answer: "We plan on having the game room ready for all students by Fall 2028."
        },
        {
            question: "Who do I contact in an emergency or to report a concern?",
            answer: "In the case of an emergency or to report a concern, Contact 713-123-4567 or send an email to name@example.com"
        },
        {
            question: "Who do I contact with questions about the Student Center?",
            answer: "You can visit our front desk where our lovely staff can help with all of your needs, or send us an email at slss@example.com"
        }

    ];

    const question_container = document.getElementById("questions")
    questions.forEach((item) => {
        const q = document.createElement("details");
        q.innerHTML = `<summary>${item.question}</summary><p>${item.answer}</p>`
        question_container.appendChild(q);
    });

    //EXPAND AND COLLAPSE BUTTON FUNCTIONALITY
    const expandAll = document.getElementById("expand-all");
    const collapseAll = document.getElementById("collapse-all");
    const allQuestions = document.querySelectorAll(".questions details");

    expandAll.addEventListener('click', () => {
        allQuestions.forEach((item) => {
            item.open = true;
        });
        console.log("ALL ITEMS OPENED");
    });

    collapseAll.addEventListener('click', () => {
        allQuestions.forEach((item) => {
            item.open = false;
        });
        console.log("ALL ITEMS CLOSED");
    });
}

//HANDLE ROOM BOOKING LOGIC
const form = document.getElementById("roombooking-form");

//ONLY RUNS WHEN FORM EXISTS
if (form) {
    const fullName = document.getElementById("fullName");
    const studentID = document.getElementById("studentID");
    const email = document.getElementById("email");
    const date = document.getElementById("date");
    const timeSlot = document.getElementById("timeSlot");
    const partySize = document.getElementById("partySize");

    form.addEventListener('submit', e => {
        e.preventDefault();

        validateInputs();
        console.log("TEST BUTTON PRESSED")
    });

    const setError = (element, message) => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.field-error');

        errorDisplay.innerText = message;
        inputControl.classList.add('field-error');
        inputControl.classList.remove('success')
    }

    const setSuccess = element => {
        const inputControl = element.parentElement;
        const errorDisplay = inputControl.querySelector('.field-error');

        errorDisplay.innerText = '';
        inputControl.classList.add('success');
        inputControl.classList.remove('field-error');
    };

    const isValidEmail = email => {
        const re = /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
        return re.test(String(email).toLowerCase());
    }

    const validateInputs = () => {
        const nameValue = fullName.value.trim();
        const cougarIDValue = studentID.value.trim();
        const emailValue = email.value.trim();
        const dateValue = date.value.trim();
        const timeSlotValue = timeSlot.value.trim();
        const partySizeValue = partySize.value.trim();

        if (nameValue === '') {
            setError(fullName, 'Full Name is required');
        } else {
            setSuccess(fullName);
        }

        if (cougarIDValue === '') {
            setError(studentID, 'Cougar ID is required');
        } else {
            setSuccess(studentID);
        }

        if (emailValue === '') {
            setError(email, 'Email is required');
        } else if (!isValidEmail(emailValue)) {
            setError(email, 'Provide a valid email address');
        } else {
            setSuccess(email);
        }

        if (dateValue === '') {
            setError(date, 'Date is required');
        } else {
            setSuccess(date);
        }

        if (timeSlotValue === '') {
            setError(timeSlot, 'Time Slot is required');
        } else {
            setSuccess(timeSlot);
        }

        if (partySizeValue === '') {
            setError(partySize, 'Party Size is required');
        } else {
            setSuccess(partySize);
        }
    };
}
