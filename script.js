let currentInput = '';
let previousInput = '';
let operation = undefined;
const displayElement = document.getElementById('display');

// --- Fungsi Kalkulator (SAMA SEPERTI SEBELUMNYA) ---
function appendNumber(number) {
    if (number === '.' && currentInput.includes('.')) return;
    
    // Perbaikan: Tambahkan penanganan agar '0' tidak double
    if (currentInput === '0' && number !== '.') {
        currentInput = number;
    } else {
        currentInput = currentInput.toString() + number.toString();
    }
    updateDisplay();
}

function chooseOperation(op) {
    if (currentInput === '') return;
    if (previousInput !== '') {
        compute();
    }
    operation = op;
    previousInput = currentInput;
    currentInput = '';
    updateDisplay();
}

function compute() {
    let computation;
    const prev = parseFloat(previousInput);
    const current = parseFloat(currentInput);

    if (isNaN(prev) || isNaN(current)) return; 

    switch (operation) {
        case '+':
            computation = prev + current;
            break;
        case '-':
            computation = prev - current;
            break;
        case '*':
            computation = prev * current;
            break;
        case '/':
            computation = prev / current;
            break;
        default:
            return; 
    }
    
    // Pembulatan biar hasilnya gak terlalu panjang (contoh: 0.333333333)
    currentInput = Math.round(computation * 100000) / 100000; 
    operation = undefined;
    previousInput = '';
    updateDisplay();
}

function clearDisplay() {
    currentInput = '';
    previousInput = '';
    operation = undefined;
    updateDisplay();
}

function updateDisplay() {
    if (operation != null) {
        // Tampilkan perhitungan yang sedang berlangsung
        displayElement.innerText = `${previousInput} ${operation} ${currentInput}`;
    } else if (currentInput !== '') {
        // Tampilkan hasil atau angka yang sedang diinput
        displayElement.innerText = currentInput;
    } else {
        // Default
        displayElement.innerText = '0';
    }
}

updateDisplay();

// --- FUNGSI BARU: TOGGLE THEME ---
function toggleTheme() {
    const body = document.body;
    // Cek apakah body saat ini memiliki class 'light-mode'
    if (body.classList.contains('light-mode')) {
        // Jika ada, hapus class 'light-mode' (kembali ke dark mode)
        body.classList.remove('light-mode');
        // Simpan preferensi di localStorage
        localStorage.setItem('theme', 'dark');
    } else {
        // Jika tidak ada, tambahkan class 'light-mode'
        body.classList.add('light-mode');
        // Simpan preferensi di localStorage
        localStorage.setItem('theme', 'light');
    }
}

// Tambahkan fungsi untuk memuat tema saat halaman dibuka
window.onload = function() {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        document.getElementById('theme-switch').checked = true;
    }
};