// ===== JOB DATA =====
const jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "HexSoftwares",
        type: "fulltime",
        location: "Remote",
        salary: "$80,000 - $100,000",
        description: "We're looking for a talented Frontend Developer to join our team. You'll be building beautiful, responsive web applications using modern technologies.",
        requirements: [
            "3+ years of experience with React or Vue.js",
            "Strong knowledge of HTML, CSS, and JavaScript",
            "Experience with responsive design",
            "Good communication skills"
        ]
    },
    {
        id: 2,
        title: "Backend Developer",
        company: "HexSoftwares",
        type: "fulltime",
        location: "Remote",
        salary: "$90,000 - $110,000",
        description: "Join our backend team to build scalable APIs and microservices. You'll work with cutting-edge technologies in a fast-paced environment.",
        requirements: [
            "4+ years of experience with Node.js or Python",
            "Experience with databases (SQL/NoSQL)",
            "Understanding of RESTful APIs",
            "Knowledge of cloud services (AWS/Azure)"
        ]
    },
    {
        id: 3,
        title: "UI/UX Designer",
        company: "HexSoftwares",
        type: "fulltime",
        location: "Remote",
        salary: "$75,000 - $95,000",
        description: "We need a creative UI/UX Designer to create amazing user experiences. You'll design interfaces that are both beautiful and functional.",
        requirements: [
            "3+ years of UI/UX design experience",
            "Proficiency in Figma or Adobe XD",
            "Understanding of user-centered design",
            "Strong portfolio"
        ]
    },
    {
        id: 4,
        title: "Junior Web Developer",
        company: "HexSoftwares",
        type: "internship",
        location: "Remote",
        salary: "$30,000 - $40,000",
        description: "Kickstart your career with our Junior Web Developer internship. You'll learn from experienced developers and work on real projects.",
        requirements: [
            "Basic knowledge of HTML, CSS, and JavaScript",
            "Eagerness to learn",
            "Good problem-solving skills",
            "Team player"
        ]
    },
    {
        id: 5,
        title: "Data Analyst",
        company: "HexSoftwares",
        type: "fulltime",
        location: "Remote",
        salary: "$85,000 - $105,000",
        description: "Join our data team to analyze and interpret complex data. You'll help drive business decisions with data insights.",
        requirements: [
            "3+ years of data analysis experience",
            "Proficiency in SQL and Python",
            "Experience with data visualization tools",
            "Strong analytical skills"
        ]
    },
    {
        id: 6,
        title: "DevOps Engineer",
        company: "HexSoftwares",
        type: "fulltime",
        location: "Remote",
        salary: "$95,000 - $115,000",
        description: "We're looking for a DevOps Engineer to help us build and maintain our infrastructure. You'll work with cloud technologies and automate deployments.",
        requirements: [
            "3+ years of DevOps experience",
            "Experience with AWS or Azure",
            "Knowledge of Docker and Kubernetes",
            "CI/CD pipeline experience"
        ]
    },
    {
        id: 7,
        title: "Marketing Intern",
        company: "HexSoftwares",
        type: "internship",
        location: "Remote",
        salary: "$25,000 - $35,000",
        description: "Join our marketing team as an intern. You'll learn digital marketing strategies and help grow our brand.",
        requirements: [
            "Interest in digital marketing",
            "Good writing skills",
            "Knowledge of social media",
            "Creative thinking"
        ]
    },
    {
        id: 8,
        title: "Full Stack Developer",
        company: "HexSoftwares",
        type: "fulltime",
        location: "Remote",
        salary: "$95,000 - $120,000",
        description: "We need a versatile Full Stack Developer who can work on both frontend and backend. You'll be building end-to-end solutions.",
        requirements: [
            "4+ years of full stack experience",
            "Proficiency in React and Node.js",
            "Experience with databases",
            "Understanding of cloud services"
        ]
    }
];

// ============================================================
// ===== AUTHENTICATION FUNCTIONS =====
// ============================================================

// Show Login Form
function showLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('signupForm').style.display = 'none';
    document.getElementById('authOverlay').classList.remove('hidden');
    clearAuthMessages();
}

// Show Signup Form
function showSignup() {
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('signupForm').style.display = 'block';
    document.getElementById('authOverlay').classList.remove('hidden');
    clearAuthMessages();
}

// Close Auth Overlay
function closeAuth() {
    document.getElementById('authOverlay').classList.add('hidden');
    clearAuthMessages();
}

// Clear Messages
function clearAuthMessages() {
    document.getElementById('loginMessage').className = 'auth-message';
    document.getElementById('loginMessage').style.display = 'none';
    document.getElementById('signupMessage').className = 'auth-message';
    document.getElementById('signupMessage').style.display = 'none';
}

// Show Auth Message
function showAuthMessage(element, message, type) {
    element.textContent = message;
    element.className = 'auth-message ' + type;
    element.style.display = 'block';
}

// ===== SIGNUP =====
function signupUser(event) {
    event.preventDefault();
    
    const name = document.getElementById('signupName').value.trim();
    const email = document.getElementById('signupEmail').value.trim();
    const password = document.getElementById('signupPassword').value.trim();
    const confirm = document.getElementById('signupConfirm').value.trim();
    const messageEl = document.getElementById('signupMessage');
    
    // Validations
    if (!name) {
        showAuthMessage(messageEl, '❌ Please enter your full name', 'error');
        return;
    }
    
    if (!email || !email.includes('@') || !email.includes('.')) {
        showAuthMessage(messageEl, '❌ Please enter a valid email address', 'error');
        return;
    }
    
    if (password.length < 6) {
        showAuthMessage(messageEl, '❌ Password must be at least 6 characters', 'error');
        return;
    }
    
    if (password !== confirm) {
        showAuthMessage(messageEl, '❌ Passwords do not match!', 'error');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('careers_users')) || [];
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
        showAuthMessage(messageEl, '❌ Email already registered! Please login.', 'error');
        return;
    }
    
    // Create new user
    users.push({ name, email, password });
    localStorage.setItem('careers_users', JSON.stringify(users));
    
    showAuthMessage(messageEl, '✅ Account created successfully! Please login.', 'success');
    
    // Clear form
    document.getElementById('signupForm').querySelector('form').reset();
    
    // Switch to login after 2 seconds
    setTimeout(() => {
        showLogin();
        document.getElementById('loginEmail').value = email;
        const loginMsg = document.getElementById('loginMessage');
        showAuthMessage(loginMsg, '✅ Account created! Please login.', 'success');
    }, 2000);
}

// ===== LOGIN =====
function loginUser(event) {
    event.preventDefault();
    
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const messageEl = document.getElementById('loginMessage');
    
    if (!email || !password) {
        showAuthMessage(messageEl, '❌ Please fill in all fields', 'error');
        return;
    }
    
    // Get users
    const users = JSON.parse(localStorage.getItem('careers_users')) || [];
    
    // Find user
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Login successful
        showAuthMessage(messageEl, '✅ Login successful! Welcome back!', 'success');
        
        // Save session
        localStorage.setItem('careers_loggedIn', JSON.stringify(user));
        
        setTimeout(() => {
            closeAuth();
            updateUI(user);
        }, 1000);
    } else {
        showAuthMessage(messageEl, '❌ Invalid email or password!', 'error');
    }
}

// ===== LOGOUT =====
function logoutUser() {
    localStorage.removeItem('careers_loggedIn');
    updateUI(null);
    // Show login popup after logout
    setTimeout(() => {
        showLogin();
    }, 300);
}

// ===== UPDATE UI =====
function updateUI(user) {
    const display = document.getElementById('userDisplay');
    const logoutBtn = document.getElementById('logoutBtn');
    const loginBtn = document.getElementById('loginBtn');
    
    if (user) {
        display.textContent = '👋 ' + user.name;
        display.style.display = 'inline-block';
        logoutBtn.style.display = 'inline-block';
        loginBtn.style.display = 'none';
    } else {
        display.textContent = '';
        display.style.display = 'none';
        logoutBtn.style.display = 'none';
        loginBtn.style.display = 'inline-block';
    }
}

// ===== CHECK LOGIN STATUS =====
function checkLoginStatus() {
    const user = JSON.parse(localStorage.getItem('careers_loggedIn'));
    if (user) {
        updateUI(user);
        document.getElementById('authOverlay').classList.add('hidden');
    } else {
        // Show login on page load if not logged in
        setTimeout(() => {
            showLogin();
        }, 500);
    }
}

// ============================================================
// ===== JOB FUNCTIONS =====
// ============================================================

// ===== FILTER JOBS =====
function filterJobs(type) {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
    });
    event.target.classList.add('active');
    
    let filtered;
    if (type === 'all') {
        filtered = jobs;
    } else {
        filtered = jobs.filter(job => job.type === type);
    }
    
    displayJobs(filtered);
    
    const count = document.getElementById('jobCount');
    if (type === 'all') {
        count.textContent = `Showing all ${filtered.length} jobs`;
    } else {
        count.textContent = `Showing ${filtered.length} ${type} positions`;
    }
}

// ===== DISPLAY JOBS =====
function displayJobs(jobsList) {
    const container = document.getElementById('jobListings');
    container.innerHTML = '';
    
    if (jobsList.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #999; grid-column: 1/-1;">No jobs found in this category</p>';
        return;
    }
    
    jobsList.forEach(job => {
        const div = document.createElement('div');
        div.className = 'job-card';
        div.onclick = () => openModal(job.id);
        
        div.innerHTML = `
            <h3 class="job-title">${job.title}</h3>
            <div class="company">🏢 ${job.company}</div>
            <div class="job-tags">
                <span class="tag ${job.type}">${job.type === 'internship' ? '🎓 Internship' : '💼 Full Time'}</span>
                <span class="tag location">📍 ${job.location}</span>
            </div>
            <p class="job-desc">${job.description.substring(0, 100)}...</p>
            <div class="job-footer">
                <span class="salary">💰 ${job.salary}</span>
                <button class="view-btn" onclick="event.stopPropagation(); openModal(${job.id})">View Details</button>
            </div>
        `;
        container.appendChild(div);
    });
}

// ===== OPEN MODAL =====
function openModal(jobId) {
    const job = jobs.find(j => j.id === jobId);
    if (!job) return;
    
    const modal = document.getElementById('jobModal');
    const body = document.getElementById('modalBody');
    
    body.innerHTML = `
        <h2 class="job-title">${job.title}</h2>
        <div class="company">🏢 ${job.company}</div>
        <div class="job-tags">
            <span class="tag ${job.type}">${job.type === 'internship' ? '🎓 Internship' : '💼 Full Time'}</span>
            <span class="tag location">📍 ${job.location}</span>
            <span class="tag" style="background:#e8f5e9; color:#2e7d32;">💰 ${job.salary}</span>
        </div>
        
        <div class="job-description">
            <h3>📋 About the Role</h3>
            <p>${job.description}</p>
        </div>
        
        <div class="job-requirements">
            <h3>📝 Requirements</h3>
            <ul>
                ${job.requirements.map(req => `<li>${req}</li>`).join('')}
            </ul>
        </div>
        
        <button class="apply-btn" onclick="applyJob()">📤 Apply Now</button>
    `;
    
    modal.style.display = 'block';
    document.body.style.overflow = 'hidden';
}

// ===== CLOSE MODAL =====
function closeModal() {
    document.getElementById('jobModal').style.display = 'none';
    document.body.style.overflow = 'auto';
}

// ===== APPLY JOB =====
function applyJob() {
    alert('🎉 Application submitted successfully!\n\nThank you for applying. We will review your application and get back to you soon.');
    closeModal();
}

// ===== CLOSE MODAL ON CLICK OUTSIDE =