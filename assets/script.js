const approvedCourses = [
  {
    code: "COS101",
    title: "Introduction to Computer Science",
    department: "Computer Science",
    level: "100 Level",
    description: "Discuss computer basics, class notes, and beginner programming ideas.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "COS102",
    title: "Problem Solving with Computers",
    department: "Computer Science",
    level: "100 Level",
    description: "Practice logic building, algorithms, and simple programming exercises.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "GST111",
    title: "Communication in English",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Prepare for presentations, essays, class tasks, and reading assignments.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "GST112",
    title: "Use of Library and Study Skills",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Share study tips, assignment reminders, and useful academic resources.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "GST113",
    title: "Nigerian Peoples and Culture",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Review lecture notes, likely questions, and group discussion topics.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "MTH101",
    title: "General Mathematics I",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Work through algebra, functions, and common test-style questions.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "MTH102",
    title: "General Mathematics II",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Practice calculus basics, examples from class, and exam preparation.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "PHY101",
    title: "General Physics I",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Review physics formulas, lab preparation, and weekly problem sets.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "PHY102",
    title: "General Physics II",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Study electricity, magnetism, and calculations with classmates.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "STA111",
    title: "Statistics I",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Practice probability, data summaries, and statistics questions.",
    link: "https://chat.whatsapp.com/"
  },
  {
    code: "STA112",
    title: "Statistics II",
    department: "Computer Science and Software Engineering",
    level: "100 Level",
    description: "Continue statistics revision with examples and peer explanations.",
    link: "https://chat.whatsapp.com/"
  }
];

const studentEmailDomain = "@student.babcock.edu.ng";

function setupMobileMenu() {
  const button = document.querySelector(".menu-toggle");
  const links = document.querySelector(".nav-links");

  if (!button || !links) return;

  button.addEventListener("click", () => {
    links.classList.toggle("open");
  });
}

function createGroupCard(group) {
  return `
    <article class="group-card">
      <div class="card-top">
        <span class="course-code">${group.code}</span>
        <span class="level-tag">${group.level}</span>
      </div>
      <h3>${group.title}</h3>
      <p class="department">${group.department}</p>
      <p>${group.description}</p>
      <a class="secondary-button" href="${group.link}" target="_blank" rel="noopener">Join WhatsApp</a>
    </article>
  `;
}

function setupGroupSearch() {
  const list = document.querySelector("#groupsList");
  const search = document.querySelector("#courseSearch");
  const resultCount = document.querySelector("#resultCount");

  if (!list || !search || !resultCount) return;

  function renderGroups(groups) {
    if (groups.length === 0) {
      list.innerHTML = '<div class="empty-state">No approved course was found for that search.</div>';
      resultCount.textContent = "No groups found.";
      return;
    }

    list.innerHTML = groups.map(createGroupCard).join("");
    resultCount.textContent = `Showing ${groups.length} approved group${groups.length === 1 ? "" : "s"}.`;
  }

  search.addEventListener("input", () => {
    const query = search.value.trim().toLowerCase();

    if (!query) {
      renderGroups(approvedCourses);
      return;
    }

    const filteredCourses = approvedCourses.filter((course) => {
      return course.code.toLowerCase().includes(query) || course.title.toLowerCase().includes(query);
    });

    renderGroups(filteredCourses);
  });

  renderGroups(approvedCourses);
}

function setError(input, message) {
  const group = input.closest(".form-group");
  const error = group ? group.querySelector(".error-message") : null;

  if (!group || !error) return;

  group.classList.toggle("has-error", Boolean(message));
  error.textContent = message;
}

function validateRequired(input, label) {
  if (input.value.trim() === "") {
    setError(input, `${label} is required.`);
    return false;
  }

  setError(input, "");
  return true;
}

function validateStudentEmail(input) {
  const email = input.value.trim().toLowerCase();

  if (email === "") {
    setError(input, "School email is required.");
    return false;
  }

  if (!email.endsWith(studentEmailDomain)) {
    setError(input, "Use a Babcock student email ending with @student.babcock.edu.ng.");
    return false;
  }

  setError(input, "");
  return true;
}

function setupAuthForms() {
  const loginForm = document.querySelector("#loginForm");
  const registerForm = document.querySelector("#registerForm");

  if (loginForm) {
    loginForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const emailValid = validateStudentEmail(loginForm.email);
      const passwordValid = validateRequired(loginForm.password, "Password");

      if (emailValid && passwordValid) {
        alert("Login validation passed. Connect this form to PHP and MySQL next.");
      }
    });
  }

  if (registerForm) {
    registerForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameValid = validateRequired(registerForm.fullName, "Full name");
      const emailValid = validateStudentEmail(registerForm.email);
      const departmentValid = validateRequired(registerForm.department, "Department");
      const passwordValid = validateRequired(registerForm.password, "Password");
      const confirmValid = validateRequired(registerForm.confirmPassword, "Confirm password");
      const passwordsMatch = registerForm.password.value === registerForm.confirmPassword.value;

      if (confirmValid && !passwordsMatch) {
        setError(registerForm.confirmPassword, "Passwords do not match.");
      }

      if (nameValid && emailValid && departmentValid && passwordValid && confirmValid && passwordsMatch) {
        alert("Registration validation passed. Connect this form to PHP and MySQL next.");
      }
    });
  }
}

setupMobileMenu();
setupGroupSearch();
setupAuthForms();
