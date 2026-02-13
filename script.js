// =====================================================
// GLOBAL STATE AND INITIALIZATION
// =====================================================

// Wait for DOM to be fully loaded before executing scripts
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all modules
    initNavigation();
    initHomePage();
    initProfileModule();
    initDataModule();
    initCalculatorModule();
    initContactModule();
    
    // Load initial module based on URL hash or default to home
    const hash = window.location.hash.substring(1) || 'home';
    navigateToModule(hash);
});

// =====================================================
// NAVIGATION SYSTEM
// =====================================================

/**
 * Initialize navigation functionality including:
 * - Click handlers for nav links
 * - Mobile hamburger menu
 * - Scroll effect on navbar
 */
function initNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('navMenu');
    const navbar = document.getElementById('navbar');
    
    // Add click handlers to all navigation links
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            const module = this.getAttribute('data-module');
            navigateToModule(module);
            
            // Close mobile menu after click
            navMenu.classList.remove('active');
        });
    });
    
    // Hamburger menu toggle for mobile
    hamburger.addEventListener('click', function() {
        navMenu.classList.toggle('active');
    });
    
    // Add scroll effect to navbar
    window.addEventListener('scroll', function() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });
}

/**
 * Navigate to a specific module and update UI
 * @param {string} moduleName - Name of the module to navigate to
 */
function navigateToModule(moduleName) {
    // Hide all modules
    document.querySelectorAll('.module').forEach(module => {
        module.classList.remove('active');
    });
    
    // Show selected module
    const targetModule = document.getElementById(moduleName);
    if (targetModule) {
        targetModule.classList.add('active');
        
        // Update active nav link
        document.querySelectorAll('.nav-link').forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-module') === moduleName) {
                link.classList.add('active');
            }
        });
        
        // Update URL hash
        window.location.hash = moduleName;
        
        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
}

// =====================================================
// HOME MODULE - Animated Statistics
// =====================================================

/**
 * Initialize home page with animated counters
 */
function initHomePage() {
    const stats = document.querySelectorAll('.stat-number');
    
    stats.forEach(stat => {
        const target = parseInt(stat.getAttribute('data-target'));
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;
        
        const updateCounter = () => {
            current += increment;
            if (current < target) {
                stat.textContent = Math.floor(current);
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target;
            }
        };
        
        // Start animation when home module is visible
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateCounter();
                    observer.unobserve(entry.target);
                }
            });
        });
        
        observer.observe(stat);
    });
}

// =====================================================
// PROFILE MODULE - localStorage Management
// =====================================================

/**
 * Initialize profile module with form handling and localStorage
 */
function initProfileModule() {
    const profileForm = document.getElementById('profileForm');
    
    // Load saved profile on page load
    loadProfile();
    
    // Handle form submission
    profileForm.addEventListener('submit', function(e) {
        e.preventDefault();
        saveProfile();
    });
}

/**
 * Save profile data to localStorage
 */
function saveProfile() {
    const profileData = {
        fullName: document.getElementById('fullName').value,
        email: document.getElementById('email').value,
        studentId: document.getElementById('studentId').value,
        major: document.getElementById('major').value,
        bio: document.getElementById('bio').value,
        createdAt: localStorage.getItem('profileCreatedAt') || new Date().toLocaleDateString(),
        updatedAt: new Date().toLocaleDateString()
    };
    
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    
    // If first time saving, store creation date
    if (!localStorage.getItem('profileCreatedAt')) {
        localStorage.setItem('profileCreatedAt', profileData.createdAt);
    }
    
    // Update display
    displayProfile(profileData);
    
    // Show success modal
    showModal('Profile Saved!', 'Your profile has been successfully saved to local storage.');
}

/**
 * Load profile from localStorage and display it
 */
function loadProfile() {
    const savedProfile = localStorage.getItem('userProfile');
    
    if (savedProfile) {
        const profileData = JSON.parse(savedProfile);
        
        // Populate form fields
        document.getElementById('fullName').value = profileData.fullName;
        document.getElementById('email').value = profileData.email;
        document.getElementById('studentId').value = profileData.studentId;
        document.getElementById('major').value = profileData.major;
        document.getElementById('bio').value = profileData.bio;
        
        // Display profile card
        displayProfile(profileData);
    }
}

/**
 * Display profile data in the profile card
 * @param {Object} data - Profile data object
 */
function displayProfile(data) {
    // Generate initials for avatar
    const initials = data.fullName.split(' ')
        .map(name => name.charAt(0))
        .join('')
        .substring(0, 2)
        .toUpperCase();
    
    document.getElementById('avatarInitials').textContent = initials;
    document.getElementById('displayName').textContent = data.fullName;
    document.getElementById('displayEmail').textContent = data.email;
    document.getElementById('displayStudentId').textContent = `ID: ${data.studentId}`;
    document.getElementById('displayMajor').textContent = data.major;
    document.getElementById('displayBio').textContent = data.bio || 'No bio provided';
    document.getElementById('profileCreated').textContent = data.createdAt;
    document.getElementById('lastUpdated').textContent = data.updatedAt;
}

/**
 * Clear all profile data from localStorage
 */
function clearProfile() {
    if (confirm('Are you sure you want to delete your profile? This action cannot be undone.')) {
        localStorage.removeItem('userProfile');
        localStorage.removeItem('profileCreatedAt');
        
        // Reset form
        document.getElementById('profileForm').reset();
        
        // Reset display
        document.getElementById('avatarInitials').textContent = '??';
        document.getElementById('displayName').textContent = 'No profile saved';
        document.getElementById('displayEmail').textContent = '-';
        document.getElementById('displayStudentId').textContent = '-';
        document.getElementById('displayMajor').textContent = '-';
        document.getElementById('displayBio').textContent = 'Save your profile to see it here';
        document.getElementById('profileCreated').textContent = '-';
        document.getElementById('lastUpdated').textContent = '-';
        
        showModal('Profile Cleared', 'Your profile has been deleted from local storage.');
    }
}

// =====================================================
// DATA MODULE - Dynamic Data Management with Chart
// =====================================================

let dataChart = null;
let dataEntries = [];

/**
 * Initialize data module with form and chart
 */
function initDataModule() {
    const dataForm = document.getElementById('dataForm');
    
    // Load saved data from localStorage
    loadDataEntries();
    
    // Handle form submission
    dataForm.addEventListener('submit', function(e) {
        e.preventDefault();
        addDataEntry();
    });
    
    // Initialize chart
    initChart();
}

/**
 * Add new data entry
 */
function addDataEntry() {
    const label = document.getElementById('dataLabel').value;
    const value = parseFloat(document.getElementById('dataValue').value);
    
    const entry = {
        id: Date.now(),
        label: label,
        value: value
    };
    
    dataEntries.push(entry);
    saveDataEntries();
    updateDataTable();
    updateChart();
    
    // Reset form
    document.getElementById('dataForm').reset();
    
    showModal('Entry Added', `Added "${label}" with value ${value}`);
}

/**
 * Delete data entry by ID
 * @param {number} id - Entry ID to delete
 */
function deleteDataEntry(id) {
    dataEntries = dataEntries.filter(entry => entry.id !== id);
    saveDataEntries();
    updateDataTable();
    updateChart();
}

/**
 * Save data entries to localStorage
 */
function saveDataEntries() {
    localStorage.setItem('dataEntries', JSON.stringify(dataEntries));
}

/**
 * Load data entries from localStorage
 */
function loadDataEntries() {
    const saved = localStorage.getItem('dataEntries');
    if (saved) {
        dataEntries = JSON.parse(saved);
        updateDataTable();
        updateChart();
    }
}

/**
 * Update data table with current entries
 */
function updateDataTable() {
    const tbody = document.getElementById('dataTableBody');
    
    if (dataEntries.length === 0) {
        tbody.innerHTML = '<tr class="empty-state"><td colspan="4">No data entries yet. Add your first entry above!</td></tr>';
        return;
    }
    
    tbody.innerHTML = dataEntries.map((entry, index) => `
        <tr>
            <td>${index + 1}</td>
            <td>${entry.label}</td>
            <td>${entry.value}</td>
            <td>
                <button class="action-button" onclick="deleteDataEntry(${entry.id})">Delete</button>
            </td>
        </tr>
    `).join('');
}

/**
 * Clear all data entries
 */
function clearAllData() {
    if (confirm('Are you sure you want to delete all data entries?')) {
        dataEntries = [];
        saveDataEntries();
        updateDataTable();
        updateChart();
        showModal('Data Cleared', 'All data entries have been deleted.');
    }
}

/**
 * Initialize Chart.js chart
 */
function initChart() {
    const ctx = document.getElementById('dataChart').getContext('2d');
    
    dataChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: [],
            datasets: [{
                label: 'Values',
                data: [],
                backgroundColor: 'rgba(0, 255, 136, 0.6)',
                borderColor: 'rgba(0, 255, 136, 1)',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: {
                        color: '#a0aec0',
                        font: {
                            family: 'IBM Plex Mono'
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    ticks: {
                        color: '#a0aec0',
                        font: {
                            family: 'IBM Plex Mono'
                        }
                    },
                    grid: {
                        color: 'rgba(30, 39, 66, 0.5)'
                    }
                },
                x: {
                    ticks: {
                        color: '#a0aec0',
                        font: {
                            family: 'IBM Plex Mono'
                        }
                    },
                    grid: {
                        color: 'rgba(30, 39, 66, 0.5)'
                    }
                }
            }
        }
    });
}

/**
 * Update chart with current data
 */
function updateChart() {
    if (!dataChart) return;
    
    dataChart.data.labels = dataEntries.map(entry => entry.label);
    dataChart.data.datasets[0].data = dataEntries.map(entry => entry.value);
    dataChart.update();
}

// =====================================================
// CALCULATOR MODULE - AI Metrics and Matrix Operations
// =====================================================

/**
 * Initialize calculator module with tab switching
 */
function initCalculatorModule() {
    const tabButtons = document.querySelectorAll('.tab-button');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            const tabName = this.getAttribute('data-tab');
            
            // Update active tab button
            tabButtons.forEach(btn => btn.classList.remove('active'));
            this.classList.add('active');
            
            // Update active tab content
            document.querySelectorAll('.tab-content').forEach(content => {
                content.classList.remove('active');
            });
            document.getElementById(`${tabName}-tab`).classList.add('active');
        });
    });
}

/**
 * Calculate AI classification metrics
 */
function calculateMetrics() {
    const tp = parseFloat(document.getElementById('tp').value) || 0;
    const tn = parseFloat(document.getElementById('tn').value) || 0;
    const fp = parseFloat(document.getElementById('fp').value) || 0;
    const fn = parseFloat(document.getElementById('fn').value) || 0;
    
    // Calculate metrics
    const accuracy = (tp + tn) / (tp + tn + fp + fn);
    const precision = tp / (tp + fp);
    const recall = tp / (tp + fn);
    const f1 = 2 * (precision * recall) / (precision + recall);
    
    // Display results
    document.getElementById('accuracy').textContent = (accuracy * 100).toFixed(2) + '%';
    document.getElementById('precision').textContent = (precision * 100).toFixed(2) + '%';
    document.getElementById('recall').textContent = (recall * 100).toFixed(2) + '%';
    document.getElementById('f1score').textContent = f1.toFixed(4);
    
    // Animate results
    document.querySelectorAll('#metricsResults .result-card').forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.4s ease ${index * 0.1}s forwards`;
        }, 10);
    });
}

/**
 * Perform matrix operations
 * @param {string} operation - Type of operation: 'add', 'multiply', 'determinant'
 */
function matrixOperation(operation) {
    // Get matrix A values
    const a11 = parseFloat(document.getElementById('a11').value);
    const a12 = parseFloat(document.getElementById('a12').value);
    const a21 = parseFloat(document.getElementById('a21').value);
    const a22 = parseFloat(document.getElementById('a22').value);
    
    const resultDiv = document.getElementById('matrixResult');
    let resultHTML = '';
    
    if (operation === 'add') {
        // Get matrix B values
        const b11 = parseFloat(document.getElementById('b11').value);
        const b12 = parseFloat(document.getElementById('b12').value);
        const b21 = parseFloat(document.getElementById('b21').value);
        const b22 = parseFloat(document.getElementById('b22').value);
        
        // Calculate sum
        const r11 = a11 + b11;
        const r12 = a12 + b12;
        const r21 = a21 + b21;
        const r22 = a22 + b22;
        
        resultHTML = `
            <div style="font-family: var(--font-display); color: var(--primary-color);">
                <h4 style="margin-bottom: 1rem;">Result: A + B</h4>
                <div style="display: grid; grid-template-columns: repeat(2, 100px); gap: 0.5rem; justify-content: center;">
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r11.toFixed(2)}</div>
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r12.toFixed(2)}</div>
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r21.toFixed(2)}</div>
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r22.toFixed(2)}</div>
                </div>
            </div>
        `;
    } else if (operation === 'multiply') {
        // Get matrix B values
        const b11 = parseFloat(document.getElementById('b11').value);
        const b12 = parseFloat(document.getElementById('b12').value);
        const b21 = parseFloat(document.getElementById('b21').value);
        const b22 = parseFloat(document.getElementById('b22').value);
        
        // Calculate product
        const r11 = a11 * b11 + a12 * b21;
        const r12 = a11 * b12 + a12 * b22;
        const r21 = a21 * b11 + a22 * b21;
        const r22 = a21 * b12 + a22 * b22;
        
        resultHTML = `
            <div style="font-family: var(--font-display); color: var(--primary-color);">
                <h4 style="margin-bottom: 1rem;">Result: A × B</h4>
                <div style="display: grid; grid-template-columns: repeat(2, 100px); gap: 0.5rem; justify-content: center;">
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r11.toFixed(2)}</div>
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r12.toFixed(2)}</div>
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r21.toFixed(2)}</div>
                    <div style="background: var(--dark-bg); padding: 1rem; border-radius: 4px; font-size: 1.5rem;">${r22.toFixed(2)}</div>
                </div>
            </div>
        `;
    } else if (operation === 'determinant') {
        // Calculate determinant: ad - bc
        const det = (a11 * a22) - (a12 * a21);
        
        resultHTML = `
            <div style="font-family: var(--font-display); color: var(--primary-color);">
                <h4 style="margin-bottom: 1rem;">Determinant of Matrix A</h4>
                <div style="font-size: 3rem; font-weight: 900;">${det.toFixed(4)}</div>
                <p style="color: var(--text-secondary); margin-top: 1rem; font-size: 0.9rem;">
                    Formula: (${a11} × ${a22}) - (${a12} × ${a21})
                </p>
            </div>
        `;
    }
    
    resultDiv.innerHTML = resultHTML;
}

/**
 * Calculate statistical measures
 */
function calculateStats() {
    const input = document.getElementById('statsInput').value;
    const numbers = input.split(',').map(n => parseFloat(n.trim())).filter(n => !isNaN(n));
    
    if (numbers.length === 0) {
        showModal('Error', 'Please enter valid numbers separated by commas.');
        return;
    }
    
    // Calculate mean
    const mean = numbers.reduce((a, b) => a + b, 0) / numbers.length;
    
    // Calculate median
    const sorted = [...numbers].sort((a, b) => a - b);
    const median = sorted.length % 2 === 0
        ? (sorted[sorted.length / 2 - 1] + sorted[sorted.length / 2]) / 2
        : sorted[Math.floor(sorted.length / 2)];
    
    // Calculate variance
    const variance = numbers.reduce((sum, num) => sum + Math.pow(num - mean, 2), 0) / numbers.length;
    
    // Calculate standard deviation
    const stddev = Math.sqrt(variance);
    
    // Display results
    document.getElementById('mean').textContent = mean.toFixed(2);
    document.getElementById('median').textContent = median.toFixed(2);
    document.getElementById('stddev').textContent = stddev.toFixed(2);
    document.getElementById('variance').textContent = variance.toFixed(2);
    
    // Animate results
    document.querySelectorAll('#statsResults .result-card').forEach((card, index) => {
        card.style.animation = 'none';
        setTimeout(() => {
            card.style.animation = `fadeInUp 0.4s ease ${index * 0.1}s forwards`;
        }, 10);
    });
}

// =====================================================
// CONTACT MODULE - Form Validation
// =====================================================

/**
 * Initialize contact module with real-time validation
 */
function initContactModule() {
    const contactForm = document.getElementById('contactForm');
    const messageField = document.getElementById('contactMessage');
    const charCounter = document.getElementById('charCounter');
    
    // Character counter for message field
    messageField.addEventListener('input', function() {
        const length = this.value.length;
        charCounter.textContent = `${length} character${length !== 1 ? 's' : ''}`;
    });
    
    // Real-time validation on blur
    document.getElementById('contactName').addEventListener('blur', validateName);
    document.getElementById('contactEmail').addEventListener('blur', validateEmail);
    document.getElementById('contactSubject').addEventListener('blur', validateSubject);
    document.getElementById('contactMessage').addEventListener('blur', validateMessage);
    
    // Form submission
    contactForm.addEventListener('submit', handleContactSubmit);
    
    // Load submission history
    loadSubmissionHistory();
}

/**
 * Validate name field
 */
function validateName() {
    const nameField = document.getElementById('contactName');
    const errorField = document.getElementById('nameError');
    
    if (nameField.value.trim().length < 2) {
        errorField.textContent = 'Name must be at least 2 characters long';
        return false;
    }
    
    errorField.textContent = '';
    return true;
}

/**
 * Validate email field
 */
function validateEmail() {
    const emailField = document.getElementById('contactEmail');
    const errorField = document.getElementById('emailError');
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    
    if (!emailRegex.test(emailField.value)) {
        errorField.textContent = 'Please enter a valid email address';
        return false;
    }
    
    errorField.textContent = '';
    return true;
}

/**
 * Validate subject field
 */
function validateSubject() {
    const subjectField = document.getElementById('contactSubject');
    const errorField = document.getElementById('subjectError');
    
    if (subjectField.value === '') {
        errorField.textContent = 'Please select a subject';
        return false;
    }
    
    errorField.textContent = '';
    return true;
}

/**
 * Validate message field
 */
function validateMessage() {
    const messageField = document.getElementById('contactMessage');
    const errorField = document.getElementById('messageError');
    
    if (messageField.value.trim().length < 10) {
        errorField.textContent = 'Message must be at least 10 characters long';
        return false;
    }
    
    errorField.textContent = '';
    return true;
}

/**
 * Handle contact form submission
 */
function handleContactSubmit(e) {
    e.preventDefault();
    
    // Validate all fields
    const isNameValid = validateName();
    const isEmailValid = validateEmail();
    const isSubjectValid = validateSubject();
    const isMessageValid = validateMessage();
    
    // Check terms checkbox
    const termsChecked = document.getElementById('agreeTerms').checked;
    const termsError = document.getElementById('termsError');
    
    if (!termsChecked) {
        termsError.textContent = 'You must agree to the terms and conditions';
        return;
    }
    termsError.textContent = '';
    
    // If all validations pass
    if (isNameValid && isEmailValid && isSubjectValid && isMessageValid && termsChecked) {
        // Create submission object
        const submission = {
            name: document.getElementById('contactName').value,
            email: document.getElementById('contactEmail').value,
            subject: document.getElementById('contactSubject').value,
            message: document.getElementById('contactMessage').value,
            timestamp: new Date().toLocaleString()
        };
        
        // Save to history
        saveSubmission(submission);
        
        // Reset form
        document.getElementById('contactForm').reset();
        document.getElementById('charCounter').textContent = '0 characters';
        
        // Show success modal
        showModal('Message Sent!', `Thank you, ${submission.name}! Your message has been recorded.`);
    }
}

/**
 * Save submission to localStorage and update history display
 */
function saveSubmission(submission) {
    let history = JSON.parse(localStorage.getItem('contactHistory') || '[]');
    history.unshift(submission); // Add to beginning
    
    // Keep only last 5 submissions
    if (history.length > 5) {
        history = history.slice(0, 5);
    }
    
    localStorage.setItem('contactHistory', JSON.stringify(history));
    loadSubmissionHistory();
}

/**
 * Load and display submission history
 */
function loadSubmissionHistory() {
    const history = JSON.parse(localStorage.getItem('contactHistory') || '[]');
    const historyList = document.getElementById('historyList');
    
    if (history.length === 0) {
        historyList.innerHTML = '<p class="empty-state">No submissions yet</p>';
        return;
    }
    
    historyList.innerHTML = history.map(sub => `
        <div class="history-item">
            <strong>${sub.subject}</strong> - ${sub.name}
            <small>${sub.timestamp}</small>
        </div>
    `).join('');
}

// =====================================================
// MODAL SYSTEM
// =====================================================

/**
 * Show success modal with custom message
 * @param {string} title - Modal title
 * @param {string} message - Modal message
 */
function showModal(title, message) {
    const modal = document.getElementById('successModal');
    document.getElementById('modalTitle').textContent = title;
    document.getElementById('modalMessage').textContent = message;
    modal.classList.add('active');
}

/**
 * Close the modal
 */
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
document.addEventListener('click', function(e) {
    const modal = document.getElementById('successModal');
    if (e.target === modal) {
        closeModal();
    }
});

// =====================================================
// UTILITY FUNCTIONS
// =====================================================

/**
 * Format date to readable string
 * @param {Date} date - Date object to format
 * @returns {string} Formatted date string
 */
function formatDate(date) {
    return new Date(date).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

/**
 * Generate random ID
 * @returns {number} Random ID
 */
function generateId() {
    return Date.now() + Math.random();
}

// =====================================================
// PERFORMANCE OPTIMIZATION
// =====================================================

// Debounce function for performance optimization
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// =====================================================
// ERROR HANDLING
// =====================================================

// Global error handler
window.addEventListener('error', function(e) {
    console.error('An error occurred:', e.error);
});

// =====================================================
// ACCESSIBILITY ENHANCEMENTS
// =====================================================

// Add keyboard navigation support
document.addEventListener('keydown', function(e) {
    // Close modal on Escape key
    if (e.key === 'Escape') {
        closeModal();
    }
});

// =====================================================
// END OF SCRIPT
// =====================================================

console.log('AI Course Project initialized successfully! 🚀');
