document.addEventListener("DOMContentLoaded", function() {
    const prefill = localStorage.getItem('selectedRestaurant');
    if(prefill && document.getElementById('resRestaurant')) {
        document.getElementById('resRestaurant').value = prefill;
        updateDeposit();
        localStorage.removeItem('selectedRestaurant');
    }
});

function getRecommendation() {
    const diet = document.getElementById('diet').value;
    const budget = document.getElementById('budget').value;
    const purpose = document.getElementById('purpose').value;
    
    let result = "Volt Cafe";
    
    if (diet === "halal" && budget === "low") {
        result = "Yelken Kebabs";
    } else if (purpose === "business") {
        result = "Big Star Cafe";
    } else if (purpose === "casual" && budget !== "high") {
        result = "Guzman y Gomez";
    } else if (purpose === "date" && budget === "high") {
        result = "The Pines Fine Dining";
    } else if (purpose === "casual" && budget === "medium") {
        result = "The Hang-Out Lounge";
    }

    document.getElementById('recResult').style.display = 'block';
    document.getElementById('recName').innerText = result;
}

function bookRecommended() {
    const res = document.getElementById('recName').innerText;
    localStorage.setItem('selectedRestaurant', res);
    window.location.href = "reservation.html";
}

function validateRegistration(e) {
    let errors = [];
    const user = document.getElementById('username').value;
    const email = document.getElementById('email').value;
    const phone = document.getElementById('phone').value;
    const pass = document.getElementById('password').value;
    const conf = document.getElementById('confirmPass').value;
    const gender = document.querySelector('input[name="gender"]:checked');

    if (!/^[a-zA-Z0-9_]{5,}$/.test(user)) errors.push("Username must be at least 5 chars (letters, numbers, underscores).");
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.push("Valid email required.");
    if (!/^\d{8,15}$/.test(phone)) errors.push("Phone must be 8-15 digits.");
    
    const passRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[\W_]).{10,}$/;
    if (!passRegex.test(pass)) errors.push("Password must be 10+ chars with upper, lower, number, and special char.");
    if (pass !== conf) errors.push("Passwords do not match.");
    if (!gender) errors.push("Gender must be selected.");

    if (errors.length > 0) {
        document.getElementById('regErrors').innerHTML = errors.join("<br>");
        e.preventDefault();
        return false;
    }
    return true;
}

function updateDeposit() {
    const select = document.getElementById('resRestaurant');
    const deposit = select.options[select.selectedIndex].getAttribute('data-deposit');
    document.getElementById('depositDisplay').innerText = deposit;
    document.getElementById('depositAmount').value = deposit;
}

function togglePayment() {
    const method = document.getElementById('payMethod').value;
    if (method === 'voucher') {
        document.getElementById('voucherDiv').style.display = 'block';
        document.getElementById('cardDiv').style.display = 'none';
    } else {
        document.getElementById('voucherDiv').style.display = 'none';
        document.getElementById('cardDiv').style.display = 'block';
    }
}

function copyEmail() {
    if (document.getElementById('sameEmail').checked) {
        document.getElementById('billingEmail').value = document.getElementById('resEmail').value;
    } else {
        document.getElementById('billingEmail').value = '';
    }
}

function validateReservation(e) {
    let errors = [];
    const name = document.getElementById('resName').value;
    const email = document.getElementById('resEmail').value;
    const phone = document.getElementById('resPhone').value;
    const date = new Date(document.getElementById('resDate').value);
    const people = document.getElementById('resPeople').value;
    const method = document.getElementById('payMethod').value;

    if (!name || !email || !document.getElementById('resDate').value) errors.push("Please fill all required fields.");
    if (!/^\S+@\S+\.\S+$/.test(email)) errors.push("Valid email required.");
    if (!/^\d{10,}$/.test(phone)) errors.push("Phone must be at least 10 digits.");
    if (date < new Date()) errors.push("Date must not be in the past.");
    if (people < 1) errors.push("Number of people must be greater than 0.");

    if (method === 'online') {
        const cardType = document.getElementById('cardSelect').value;
        const cardNum = document.getElementById('cardNumber').value;
        if (!/^\d+$/.test(cardNum)) {
            errors.push("Credit card must contain digits only.");
        } else if (cardType === 'visa' && cardNum.length !== 16) {
            errors.push("Visa/Mastercard requires 16 digits.");
        } else if (cardType === 'amex' && cardNum.length !== 15) {
            errors.push("Amex requires 15 digits.");
        }
    }

    if (errors.length > 0) {
        document.getElementById('resErrors').innerHTML = errors.join("<br>");
        e.preventDefault();
        return false;
    }
    return true;
}