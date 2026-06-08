// --- CONFIGURATION ---
// CHANGE THE PASSWORD HERE
const ADMIN_PASSWORD = "Sonda2024"; 

// CHANGE YOUR WHATSAPP NUMBER HERE (Use international format without + or spaces)
// Example: "1234567890" for +1 234 567 890
const WHATSAPP_NUMBER = "918918614763";

// Defined Time Slots
const timeSlots = [
    "09:00 AM", "10:00 AM", "11:00 AM", "01:00 PM", 
    "02:00 PM", "03:00 PM", "04:00 PM"
];

// Initialize Page
document.addEventListener('DOMContentLoaded', () => {
    populateTimeSlots();
    setupWhatsApp();
    
    // Set minimum date to today
    const dateInput = document.getElementById('date');
    const today = new Date().toISOString().split('T')[0];
    dateInput.setAttribute('min', today);

    // Handle Booking Form Submit
    document.getElementById('bookingForm').addEventListener('submit', function(e) {
        e.preventDefault();
        saveBooking();
    });

    // Handle Login Form Submit
    document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        checkLogin();
    });
});

// Populate Dropdown
function populateTimeSlots() {
    const select = document.getElementById('time');
    timeSlots.forEach(slot => {
        const option = document.createElement('option');
        option.value = slot;
        option.textContent = slot;
        select.appendChild(option);
    });
}

// Setup WhatsApp Link
function setupWhatsApp() {
    const whatsappBtn = document.getElementById('whatsappBtn');
    const message = "Hello Seller, I would like to inquire about an appointment.";
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
    
    whatsappBtn.setAttribute('href', whatsappUrl);
}

// --- USER FUNCTIONS ---

function saveBooking() {
    const name = document.getElementById('name').value;
    const phone = document.getElementById('phone').value;
    const date = document.getElementById('date').value;
    const time = document.getElementById('time').value;

    const newAppointment = {
        id: Date.now(),
        name, phone, date, time
    };

    let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    appointments.push(newAppointment);
    localStorage.setItem('appointments', JSON.stringify(appointments));

    alert('Appointment Booked Successfully!');
    document.getElementById('bookingForm').reset();
}

// --- NAVIGATION ---

function showPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });

    document.getElementById(pageName + '-page').classList.add('active');

    if(pageName === 'admin') {
        loadAdminTable();
    }
}

// --- ADMIN LOGIN ---

function checkLogin() {
    const username = document.getElementById('adminUser').value;
    const password = document.getElementById('adminPass').value;
    const errorMsg = document.getElementById('loginError');

    if (username === "SondaAttarAdmin" && password === ADMIN_PASSWORD) {
        document.getElementById('adminUser').value = '';
        document.getElementById('adminPass').value = '';
        errorMsg.textContent = '';
        showPage('admin');
    } else {
        errorMsg.textContent = 'Invalid username or password';
    }
}

function logout() {
    showPage('booking');
    alert('Logged out successfully');
}

// --- ADMIN FUNCTIONS ---

function loadAdminTable() {
    const appointments = JSON.parse(localStorage.getItem('appointments')) || [];
    const tbody = document.getElementById('adminTableBody');
    const noDataMsg = document.getElementById('noDataMsg');
    
    tbody.innerHTML = '';

    if (appointments.length === 0) {
        noDataMsg.style.display = 'block';
    } else {
        noDataMsg.style.display = 'none';
        appointments.forEach(app => {
            const row = document.createElement('tr');
            
            row.innerHTML = `
                <td>${app.name}</td>
                <td>${app.phone}</td>
                <td>${app.date}</td>
                <td>${app.time}</td>
                <td><button onclick="deleteAppointment(${app.id})" style="color:red; border:1px solid red; background:none; cursor:pointer;">Cancel</button></td>
            `;
            tbody.appendChild(row);
        });
    }
}

function deleteAppointment(id) {
    if(confirm('Are you sure you want to cancel this appointment?')) {
        let appointments = JSON.parse(localStorage.getItem('appointments')) || [];
        appointments = appointments.filter(app => app.id !== id);
        localStorage.setItem('appointments', JSON.stringify(appointments));
        loadAdminTable();
    }
}

function clearAllData() {
    if(confirm('WARNING: This will delete all bookings. Are you sure?')) {
        localStorage.removeItem('appointments');
        loadAdminTable();
    }
}