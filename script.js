/*
  Foundation of Computing Quiz - 30 Multiple Choice Questions
  Covers Chapters 1-4 (Basics, Internet, Computers & Mobile Devices, Programs & Apps)
  Name/email not required.
*/

const RECEIVER_EMAIL = "sacidahmed987@gmail.com";
const TOTAL_QUESTIONS = 30;

const multipleChoiceQuestions = [
  // Chapter 1 - Computer Basics
  {
    topic: "Chapter 1 - Computer Basics",
    text: "Which statement best describes the difference between data and information?",
    options: [
      "Data is processed items; information is raw, unorganized facts",
      "Data is raw facts; information is data that has been processed into a meaningful form",
      "Data and information are identical terms used interchangeably in computing",
      "Data is output from a computer; information is input to a computer"
    ],
    answer: 1
  },
  {
    topic: "Chapter 1 - Computer Basics",
    text: "Which component is primarily responsible for executing instructions and performing calculations?",
    options: ["Solid-state drive (SSD)", "Central processing unit (CPU)", "Random access memory (RAM)", "Power supply unit (PSU)"],
    answer: 1
  },
  {
    topic: "Chapter 1 - Computer Basics",
    text: "Which type of memory is volatile and loses its contents when power is turned off?",
    options: ["ROM", "Flash memory", "RAM", "Hard disk storage"],
    answer: 2
  },
  {
    topic: "Chapter 1 - Computer Basics",
    text: "Which of the following is an input device rather than an output device?",
    options: ["Monitor", "Printer", "Scanner", "Speaker"],
    answer: 2
  },
  {
    topic: "Chapter 1 - Computer Basics",
    text: "An operating system is best classified as which type of software?",
    options: ["Application software", "System software", "Utility software only", "Firmware only"],
    answer: 1
  },
  {
    topic: "Chapter 1 - Computer Basics",
    text: "Which storage option typically provides the fastest access time for active programs?",
    options: ["Optical disc", "Magnetic hard disk", "Solid-state drive", "External tape drive"],
    answer: 2
  },
  {
    topic: "Chapter 1 - Communications and Networks",
    text: "According to Chapter 1, a network is a collection of computers and devices connected together, often wirelessly, via ____.",
    options: [
      "communications devices and transmission media",
      "input devices and output devices only",
      "storage media and memory cards only",
      "web browsers and search engines only"
    ],
    answer: 0
  },
  {
    topic: "Chapter 1 - Computer Basics",
    text: "Which term refers to a set of programs that coordinates all activities among computer hardware devices?",
    options: ["Application suite", "Operating system", "Compiler", "Database"],
    answer: 1
  },

  // Chapter 2 - The Internet
  {
    topic: "Chapter 2 - The Internet",
    text: "What is the primary function of a DNS server?",
    options: [
      "To encrypt all web traffic between a browser and a server",
      "To translate domain names into IP addresses",
      "To assign MAC addresses to network adapters",
      "To store website content for offline browsing"
    ],
    answer: 1
  },
  {
    topic: "Chapter 2 - The Internet",
    text: "Which protocol is commonly used to transfer web pages from a web server to a browser?",
    options: ["FTP", "SMTP", "HTTP/HTTPS", "POP3"],
    answer: 2
  },
  {
    topic: "Chapter 2 - Connecting to the Internet",
    text: "Which statement correctly describes the relationship among domain name, IP address, and DNS as presented in Chapter 2?",
    options: [
      "A DNS server translates a domain name into its associated IP address",
      "An IP address translates a DNS server into a domain name",
      "A domain name is a numeric sequence that replaces the need for an IP address",
      "A DNS server assigns a domain name to a browser tab permanently"
    ],
    answer: 0
  },
  {
    topic: "Chapter 2 - The Internet",
    text: "Which part of the URL 'https://www.example.com/docs/index.html' is the top-level domain?",
    options: ["https", "www", "com", "docs"],
    answer: 2
  },
  {
    topic: "Chapter 2 - The Internet",
    text: "Which Internet service is primarily used for real-time voice and video communication over IP networks?",
    options: ["FTP", "VoIP", "SMTP", "Telnet"],
    answer: 1
  },
  {
    topic: "Chapter 2 - The Internet",
    text: "Which technology typically provides the fastest and most stable home Internet connection?",
    options: ["Dial-up", "Fiber-optic broadband", "Satellite (high latency)", "Analog modem"],
    answer: 1
  },
  {
    topic: "Chapter 2 - The Internet",
    text: "What is the main purpose of a web browser?",
    options: [
      "To host websites and manage server databases",
      "To request, retrieve, and display web content",
      "To assign IP addresses to client devices",
      "To filter spam from incoming email messages"
    ],
    answer: 1
  },
  {
    topic: "Chapter 2 - The Internet",
    text: "Which of the following is a valid example of a search query operator use (conceptually)?",
    options: [
      "Using quotes to search for an exact phrase",
      "Using a firewall to block a website",
      "Using a router to forward packets",
      "Using DNS to cache a page permanently"
    ],
    answer: 0
  },

  // Chapter 3 - Computers and Mobile Devices
  {
    topic: "Chapter 3 - Computers and Mobile Devices",
    text: "Which device is best described as a portable personal computer with a built-in screen and keyboard in a clamshell design?",
    options: ["Desktop", "Laptop", "Server", "Mainframe"],
    answer: 1
  },
  {
    topic: "Chapter 3 - Computers and Mobile Devices",
    text: "Which port is most commonly used to connect modern peripherals and also supports data transfer and power delivery?",
    options: ["VGA", "Serial port", "USB", "PS/2"],
    answer: 2
  },
  {
    topic: "Chapter 3 - Computers and Mobile Devices",
    text: "A server is primarily designed to:",
    options: [
      "Perform a single user's entertainment tasks only",
      "Provide services or resources to other computers on a network",
      "Replace all client computers in a network",
      "Operate only without an operating system"
    ],
    answer: 1
  },
  {
    topic: "Chapter 3 - Computers and Mobile Devices",
    text: "Which statement about SSDs compared to traditional HDDs is most accurate?",
    options: [
      "SSDs have moving mechanical parts, HDDs do not",
      "SSDs generally have faster access times and no moving parts",
      "HDDs are always smaller in physical size than SSDs",
      "SSDs cannot be used as internal storage"
    ],
    answer: 1
  },
  {
    topic: "Chapter 3 - Computers and Mobile Devices",
    text: "Cloud storage allows users to:",
    options: [
      "Store files on Internet servers and access them from multiple devices",
      "Store files only on a local USB drive",
      "Increase CPU clock speed remotely",
      "Convert RAM into permanent storage"
    ],
    answer: 0
  },
  {
    topic: "Chapter 3 - Mobile Devices",
    text: "Which device, as defined in Chapter 3, is typically used in a home to stream digital media from a computer or network to a television, projector, or other entertainment device?",
    options: [
      "Portable media player",
      "Digital media player (streaming media player)",
      "E-book reader",
      "Wearable device"
    ],
    answer: 1
  },
  {
    topic: "Chapter 3 - Computers and Mobile Devices",
    text: "What is the main purpose of a surge protector?",
    options: [
      "To increase Internet bandwidth",
      "To protect equipment from voltage spikes",
      "To cool down the CPU",
      "To back up files automatically"
    ],
    answer: 1
  },

  // Chapter 4 - Programs and Apps
  {
    topic: "Chapter 4 - Programs and Apps",
    text: "Which type of software is designed to help users perform specific personal or business tasks?",
    options: ["Operating system software", "Application software", "Device drivers only", "BIOS firmware"],
    answer: 1
  },
  {
    topic: "Chapter 4 - Programs and Apps",
    text: "Which program type is best suited for creating and editing text documents such as letters and reports?",
    options: ["Spreadsheet software", "Word processing software", "Presentation software", "Database software"],
    answer: 1
  },
  {
    topic: "Chapter 4 - Productivity Applications",
    text: "According to Chapter 4, which software allows a user to plan, schedule, track, and analyze the events, resources, and costs of a project?",
    options: [
      "Accounting software",
      "Project management software",
      "Document management software",
      "Personal finance software"
    ],
    answer: 1
  },
  {
    topic: "Chapter 4 - Programs and Apps",
    text: "Which software is primarily used to create slide shows for meetings or lectures?",
    options: ["Presentation software", "Word processing software", "Email client", "Compression utility"],
    answer: 0
  },
  {
    topic: "Chapter 4 - Programs and Apps",
    text: "A database management system (DBMS) is mainly used to:",
    options: [
      "Edit video and audio tracks",
      "Create, access, and manage organized collections of data",
      "Protect a network from malware",
      "Design web page layouts only"
    ],
    answer: 1
  },
  {
    topic: "Chapter 4 - Programs and Apps",
    text: "Which is an example of a utility program?",
    options: ["File compression tool", "Video game", "Web browser", "Photo editor"],
    answer: 0
  },
  {
    topic: "Chapter 4 - Programs and Apps",
    text: "Phishing is best described as:",
    options: [
      "A hardware failure caused by overheating",
      "A scam that attempts to obtain personal information by posing as a trustworthy entity",
      "A method for compressing large files",
      "A technique for improving Wi-Fi signal strength"
    ],
    answer: 1
  }
];

const form = document.getElementById("quizForm");
const multipleChoiceContainer = document.getElementById("multipleChoiceContainer");
const resultsPanel = document.getElementById("resultsPanel");
const formMessage = document.getElementById("formMessage");

function renderQuestions() {
  multipleChoiceContainer.innerHTML = multipleChoiceQuestions.map((question, index) => `
    <fieldset class="question-card" data-type="choice" data-index="${index}">
      <legend>
        <span class="question-topic">${question.topic}</span><br />
        <span class="question-number">${index + 1}.</span>
        <span class="question-text">${question.text}</span>
      </legend>
      <div class="options-grid">
        ${question.options.map((option, optionIndex) => `
          <label class="option-label">
            <input type="radio" name="choice-${index}" value="${optionIndex}" />
            <span class="radio-circle" aria-hidden="true"></span>
            <span>${option}</span>
          </label>
        `).join("")}
      </div>
    </fieldset>
  `).join("");
}

function getAnswers() {
  return multipleChoiceQuestions.map((_, index) => {
    const selected = form.querySelector(`input[name="choice-${index}"]:checked`);
    return selected ? Number(selected.value) : null;
  });
}

function answeredTotal(answers) {
  return answers.filter((answer) => answer !== null).length;
}

function updateProgress() {
  const answers = getAnswers();
  const answered = answeredTotal(answers);
  const percent = Math.round((answered / TOTAL_QUESTIONS) * 100);
  document.getElementById("answeredCount").textContent = String(answered);
  document.getElementById("progressPercent").textContent = `${percent}%`;
  document.getElementById("progressFill").style.width = `${percent}%`;
}

function checkAnswers(answers) {
  return multipleChoiceQuestions.map((question, index) => {
    const value = answers[index];
    return {
      number: index + 1,
      text: question.text,
      yourAnswer: value === null ? "No answer" : question.options[value],
      correctAnswer: question.options[question.answer],
      correct: value === question.answer,
      unanswered: value === null,
      topic: question.topic
    };
  });
}

function resultText(score) {
  if (score >= 27) return "Excellent! You have a strong grasp of these chapters.";
  if (score >= 21) return "Great work! Review the missed questions to lock it in.";
  if (score >= 15) return "Good effort. A quick review of the weak areas will help a lot.";
  return "Keep going. Review the chapters and try again.";
}

function renderResults(checked) {
  const correct = checked.filter((item) => item.correct).length;
  const unanswered = checked.filter((item) => item.unanswered).length;
  const incorrect = TOTAL_QUESTIONS - correct - unanswered;
  const percentage = Math.round((correct / TOTAL_QUESTIONS) * 100);

  document.getElementById("scoreValue").textContent = String(correct);
  document.getElementById("correctCount").textContent = String(correct);
  document.getElementById("incorrectCount").textContent = String(incorrect);
  document.getElementById("unansweredCount").textContent = String(unanswered);
  document.getElementById("percentageValue").textContent = `${percentage}%`;
  document.getElementById("resultMessage").innerHTML = `<strong>${resultText(correct)}</strong>${unanswered ? ` ${unanswered} question(s) left unanswered.` : ""}`;
  document.getElementById("scoreRing").style.background = `conic-gradient(var(--olive) ${percentage}%, #e8ebe1 ${percentage}%)`;
  document.getElementById("reviewList").innerHTML = checked.map((item) => `
    <div class="review-item ${item.correct ? "correct" : "incorrect"}">
      <span class="review-icon">${item.correct ? "✓" : "!"}</span>
      <div>
        <p class="review-question">${item.number}. ${item.text}</p>
        <p class="review-answer">Your answer: <strong>${item.yourAnswer}</strong>${item.correct ? "" : ` · Correct answer: <strong>${item.correctAnswer}</strong>`}</p>
      </div>
      <span class="review-result ${item.correct ? "correct-text" : "incorrect-text"}">${item.correct ? "Correct" : "Review"}</span>
    </div>
  `).join("");

  resultsPanel.hidden = false;
  resultsPanel.scrollIntoView({ behavior: "smooth", block: "start" });
  return { correct, incorrect, unanswered, percentage };
}

async function sendResults(result, checked) {
  const answerSummary = checked.map((item) => `${item.number}. ${item.yourAnswer}${item.correct ? " (correct)" : ` (correct: ${item.correctAnswer})`}`).join("\n");
  const response = await fetch(`https://formsubmit.co/ajax/${encodeURIComponent(RECEIVER_EMAIL)}`, {
    method: "POST",
    headers: { "Content-Type": "application/json", Accept: "application/json" },
    body: JSON.stringify({
      _subject: "FOC Quiz Result - Chapters 1-4",
      _template: "table",
      score: `${result.correct}/${TOTAL_QUESTIONS} (${result.percentage}%)`,
      correct: result.correct,
      incorrect: result.incorrect,
      unanswered: result.unanswered,
      answers: answerSummary
    })
  });
  const data = await response.json();
  if (!response.ok || (data.success !== true && data.success !== "true")) throw new Error(data.message || "Email error");
}

function markUnanswered(answers) {
  const unanswered = [];
  answers.forEach((answer, index) => {
    const card = document.querySelector(`[data-type="choice"][data-index="${index}"]`);
    card.classList.toggle("is-unanswered", answer === null);
    if (answer === null) unanswered.push(index);
  });
  return unanswered;
}

form.addEventListener("change", updateProgress);
form.addEventListener("input", updateProgress);

form.addEventListener("submit", async (event) => {
  event.preventDefault();
  const answers = getAnswers();
  const unanswered = markUnanswered(answers);
  if (unanswered.length) {
    formMessage.className = "form-message error";
    formMessage.textContent = `Please answer ${unanswered.length} remaining question(s) before submitting.`;
    return;
  }
  const checked = checkAnswers(answers);
  const result = renderResults(checked);
  formMessage.className = "form-message";
  formMessage.textContent = "Submitting result...";
  try {
    await sendResults(result, checked);
    formMessage.className = "form-message success";
    formMessage.textContent = "Your result was calculated and sent successfully.";
  } catch (error) {
    formMessage.className = "form-message error";
    formMessage.textContent = "Your result is shown, but sending by email failed. Check FormSubmit activation or spam folder.";
  }
});

document.getElementById("retakeButton").addEventListener("click", () => {
  form.reset();
  resultsPanel.hidden = true;
  formMessage.className = "form-message";
  formMessage.textContent = "";
  document.querySelectorAll(".is-unanswered").forEach((item) => item.classList.remove("is-unanswered"));
  updateProgress();
  window.scrollTo({ top: 0, behavior: "smooth" });
});

renderQuestions();
updateProgress();
