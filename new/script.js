/* ==================================================================
   A. GLOBAL HELPER FUNCTIONS
   (Must be outside DOMContentLoaded to work with HTML onclick attributes)
   ================================================================== */

/**
 * Settings Page: Save Button Animation
 */
function saveSettings() {
    const saveBtn = document.querySelector('.btn-save');
    if(!saveBtn) return;
    
    const originalText = saveBtn.innerText;
    
    // 1. Change State to Loading
    saveBtn.innerText = "Saving...";
    saveBtn.style.opacity = "0.7";
    saveBtn.disabled = true;

    // 2. Simulate Success after 1 second
    setTimeout(() => {
        saveBtn.innerText = "Saved!";
        saveBtn.style.background = "#00e676"; // Green
        saveBtn.style.opacity = "1";
        
        // 3. Revert to original state after 2 more seconds
        setTimeout(() => {
            saveBtn.innerText = originalText;
            saveBtn.style.background = ""; 
            saveBtn.disabled = false;
        }, 2000);
    }, 1000);
}

/**
 * Timetable Page: Tab Switching Logic
 */
function openDay(evt, dayName) {
    // 1. Hide all schedule containers
    const schedules = document.getElementsByClassName("day-schedule");
    for (let i = 0; i < schedules.length; i++) {
        schedules[i].style.display = "none";
        schedules[i].classList.remove("active-day");
    }

    // 2. Remove 'active' class from all buttons
    const tabLinks = document.getElementsByClassName("day-btn");
    for (let i = 0; i < tabLinks.length; i++) {
        tabLinks[i].classList.remove("active");
    }

    // 3. Show the specific day
    const activeSchedule = document.getElementById(dayName);
    if (activeSchedule) {
        activeSchedule.style.display = "block";
        // Slight delay for fade-in animation
        setTimeout(() => activeSchedule.classList.add("active-day"), 10);
    }
    
    // 4. Highlight the clicked button
    if (evt && evt.currentTarget) {
        evt.currentTarget.classList.add("active");
    }
}


/* ==================================================================
   B. DOM CONTENT LOADED
   (Event Listeners for Login, Charts, Sidebar, etc.)
   ================================================================== */

document.addEventListener('DOMContentLoaded', function() {
    
    // ===========================
    // 1. LOGIN PAGE LOGIC
    // ===========================

    // --- Role Selection (Student / Faculty / Admin) ---
    const roleOptions = document.querySelectorAll('.role-option');
    const roleInput = document.getElementById('userRole');

    if (roleOptions.length > 0 && roleInput) {
        roleOptions.forEach(option => {
            option.addEventListener('click', function() {
                // Remove active class from all
                roleOptions.forEach(opt => opt.classList.remove('active'));
                
                // Add active class to clicked
                this.classList.add('active');
                
                // Update Hidden Input Value
                const selectedRole = this.innerText.trim().toLowerCase();
                roleInput.value = selectedRole;
                
                console.log("Role switched to:", selectedRole);
            });
        });
    }

    // --- Login Button Click & Redirection ---
    const loginBtn = document.getElementById('loginActionBtn');
    
    if (loginBtn) {
        loginBtn.addEventListener('click', function(e) {
            e.preventDefault(); // Stop form submission
            
            // Get the current role from the hidden input
            const currentRole = document.getElementById('userRole').value;
            console.log("Logging in as:", currentRole);

            // Get the loader
            const loader = document.getElementById('loader-overlay');
            
            // Show Loader Animation
            if(loader) {
                const loaderText = loader.querySelector('p');
                if(loaderText) {
                    if(currentRole === 'faculty') loaderText.innerText = "Accessing Faculty Panel...";
                    else if(currentRole === 'admin') loaderText.innerText = "Accessing Admin Console...";
                    else loaderText.innerText = "Logging in to Student Portal...";
                }
                loader.classList.add('active');
            }

            // REDIRECT LOGIC (After 2.5 seconds)
            setTimeout(() => {
                if (currentRole === 'faculty') {
                    window.location.href = 'faculty-dashboard.html';
                } 
                else if (currentRole === 'admin') {
                    alert("Admin Panel is currently under maintenance.\nRedirecting to Faculty Panel for demo.");
                    window.location.href = 'faculty-dashboard.html';
                } 
                else {
                    // Default to Student Dashboard
                    window.location.href = 'dashboard.html';
                }
            }, 2500); 
        });
    }

    // --- Forgot Password Button ---
    const resetBtn = document.getElementById('resetActionBtn');
    if (resetBtn) {
        resetBtn.addEventListener('click', function() {
            const inputField = document.getElementById('resetInput');
            const form = document.getElementById('resetForm');
            const successMsg = document.getElementById('successMessage');

            // Simple Validation
            if (!inputField || inputField.value.trim() === "") {
                alert("Please enter your Email Address or Registration Number.");
                inputField.focus();
                return;
            }

            // Button Loading State
            resetBtn.innerText = "SENDING...";
            resetBtn.style.opacity = "0.7";
            resetBtn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                if(form) form.style.display = 'none';
                if(successMsg) successMsg.style.display = 'block';
            }, 1500);
        });
    }

    // --- Show/Hide Password Toggle ---
    const toggleIcon = document.querySelector('.toggle-password');
    if (toggleIcon) {
        toggleIcon.addEventListener('click', function() {
            const passwordInput = document.getElementById('password');
            if (passwordInput) {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    this.classList.remove('fa-eye');
                    this.classList.add('fa-eye-slash');
                } else {
                    passwordInput.type = 'password';
                    this.classList.remove('fa-eye-slash');
                    this.classList.add('fa-eye');
                }
            }
        });
    }


    // ===========================
    // 2. DASHBOARD UI LOGIC
    // ===========================

    // --- Sidebar Toggle (Mobile) ---
    const toggleBtn = document.getElementById('sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    if (toggleBtn && sidebar) {
        toggleBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });

        // Close sidebar if clicking outside on mobile
        document.addEventListener('click', (e) => {
            if (window.innerWidth <= 768) {
                if (!sidebar.contains(e.target) && !toggleBtn.contains(e.target) && sidebar.classList.contains('active')) {
                    sidebar.classList.remove('active');
                }
            }
        });
    }

    // --- Active Menu Highlighting ---
    const menuItems = document.querySelectorAll('.menu li');
    if (menuItems.length > 0) {
        menuItems.forEach(item => {
            item.addEventListener('click', function() {
                // Only act if it's a dummy link (href="#")
                const link = this.querySelector('a');
                if(link && link.getAttribute('href') === '#') {
                     menuItems.forEach(i => i.classList.remove('active'));
                     this.classList.add('active');
                }
            });
        });
    }

    // --- Dynamic Date Display ---
    const dateElement = document.getElementById('currentDate');
    if (dateElement) {
        const options = { weekday: 'long', year: 'numeric', month: 'short', day: 'numeric' };
        dateElement.innerText = new Date().toLocaleDateString('en-US', options);
    }


    // ===========================
    // 3. CHART CONFIGURATION
    // ===========================

    // Only run if Chart.js is loaded
    if (typeof Chart !== 'undefined') {
        
        // 1. Student Dashboard Chart
        const studentCanvas = document.getElementById('performanceChart');
        if (studentCanvas) {
            new Chart(studentCanvas, {
                type: 'line',
                data: {
                    labels: ['Sem 1', 'Sem 2', 'Sem 3', 'Sem 4', 'Sem 5'],
                    datasets: [{
                        label: 'CGPA',
                        data: [7.8, 8.2, 8.5, 8.4, 8.9],
                        borderColor: '#00d4ff',
                        backgroundColor: 'rgba(0, 212, 255, 0.2)',
                        borderWidth: 3,
                        pointBackgroundColor: '#fff',
                        pointBorderColor: '#00d4ff',
                        tension: 0.4,
                        fill: true
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { beginAtZero: false, min: 5, max: 10, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
                        x: { grid: { display: false } }
                    }
                }
            });
        }

        // 2. Faculty Dashboard Chart
        const facultyCanvas = document.getElementById('facultyChart');
        if (facultyCanvas) {
            new Chart(facultyCanvas, {
                type: 'bar',
                data: {
                    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'],
                    datasets: [{
                        label: 'Attendance %',
                        data: [85, 90, 75, 95, 80],
                        backgroundColor: [
                            'rgba(0, 212, 255, 0.7)',
                            'rgba(0, 212, 255, 0.7)',
                            'rgba(255, 64, 129, 0.7)', // Low attendance warning color
                            'rgba(0, 212, 255, 0.7)',
                            'rgba(0, 212, 255, 0.7)'
                        ],
                        borderRadius: 5,
                        borderColor: 'transparent'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false,
                    plugins: { legend: { display: false } },
                    scales: {
                        y: { beginAtZero: true, max: 100, grid: { color: 'rgba(255, 255, 255, 0.1)' } },
                        x: { grid: { display: false } }
                    }
                }
            });
        }
    }


    // ===========================
    // 4. TIMETABLE AUTO-SELECT
    // ===========================
    const timetableDate = document.getElementById('timetableDate');
    if (timetableDate) {
        const date = new Date();
        const options = { weekday: 'long', day: 'numeric', month: 'short' };
        timetableDate.innerText = date.toLocaleDateString('en-US', options);
        
        // Map JS Day Index to ID Strings
        const days = ["Sat", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"]; 
        const today = days[date.getDay()];
        
        // Find button with today's text and click it
        const dayButtons = document.querySelectorAll('.day-btn');
        let foundToday = false;
        
        dayButtons.forEach(btn => {
            if (btn.textContent.includes(today)) {
                btn.click();
                foundToday = true;
            }
        });
        
        // Fallback to Monday if today is Sunday
        if (!foundToday && dayButtons.length > 0) {
            dayButtons[0].click();
        }
    }

});