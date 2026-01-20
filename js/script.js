// Form elements
let formEl = document.getElementById("registration");
let emailInput = document.getElementById("email");
let passw = document.getElementById('passwordfield');
let icon = document.getElementById('icon');
let successMessage = document.getElementById('success-message');

// Form submit event
formEl.addEventListener("submit", function (event) {
    event.preventDefault();
    
    let errors = {};

    // Username validation
    let username = document.getElementById("usernamefield").value.trim();
    if (username === "") {
        errors.username = "Username field can not be empty";
    }

    // Email validation
    let emailValue = emailInput.value.trim();
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (emailValue === "") {
        errors.email = "Email field can not be empty";
    } else if (!emailPattern.test(emailValue)) {
        errors.email = "Please enter a valid email";
    }

    // Password validation
    let password = document.getElementById("passwordfield").value;
    let password2 = document.getElementById("passwordfield2").value;
    
    if (password === "") {
        errors.password = "Password field can not be empty";
    } else if (password.length < 8) {
        errors.password = "Password must be at least 8 characters";
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        errors.password = "Password must contain uppercase, lowercase and number";
    }

    if (password2 === "") {
        errors.password2 = "Please repeat your password";
    } else if (password !== password2) {
        errors.password2 = "Passwords do not match";
    }

    // Gender validation
    let gender = false;
    document.querySelectorAll('input[name="gender"]').forEach((item) => {
        if (item.checked) {
            gender = true;
        }
    });

    if (!gender) {
        errors.gender = "Please select your gender";
    }

    // Terms & Conditions validation
    let agree = document.getElementById("check").checked;
    if (!agree) {
        errors.agree = "You must agree our terms and conditions";
    }

    // Clear all previous error messages
    document.querySelectorAll(".error-text").forEach((element) => {
        element.textContent = "";
        element.style.display = "none";
    });

    // Display new error messages
    for (let key in errors) {
        let pError = document.getElementById("error-" + key);
        if (pError) {
            pError.textContent = errors[key];
            pError.style.display = "block";
        }
    }

    // Update email error display
    let emailError = document.getElementById("email-error");
    if (errors.email) {
        emailError.textContent = errors.email;
        emailError.style.color = "red";
        emailError.style.display = "block";
    } else {
        emailError.style.display = "none";
    }

    // If no errors, show success message
    if (Object.keys(errors).length === 0) {
        formEl.style.display = "none";
        successMessage.style.display = "block";
        
        // Log form data (in real app, you would send to server)
        console.log("Form submitted successfully!");
        console.log({
            username: username,
            email: emailValue,
            password: password,
            gender: document.querySelector('input[name="gender"]:checked')?.value,
            termsAgreed: agree
        });
    }
});

// Real-time email validation
emailInput.addEventListener("keyup", function() {
    let emailValue = this.value.trim();
    let emailError = document.getElementById("email-error");
    let emailPattern = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (emailValue === "") {
        emailError.textContent = "";
        emailError.style.display = "none";
    } else if (!emailPattern.test(emailValue)) {
        emailError.textContent = "Please enter a valid email";
        emailError.style.color = "red";
        emailError.style.display = "block";
    } else {
        emailError.textContent = "Email is valid";
        emailError.style.color = "green";
        emailError.style.display = "block";
    }
});

// Show/hide password
icon.addEventListener('click', function() {
    if (passw.type === 'password') {
        passw.setAttribute('type', 'text');
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        passw.setAttribute('type', 'password');
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
});

// Real-time password validation
passw.addEventListener('input', function() {
    let password = this.value;
    let passwordError = document.getElementById('error-password');
    
    if (password.length > 0 && password.length < 8) {
        passwordError.textContent = "Password must be at least 8 characters";
        passwordError.style.display = "block";
    } else if (password.length >= 8 && !/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        passwordError.textContent = "Password must contain uppercase, lowercase and number";
        passwordError.style.display = "block";
    } else if (password.length >= 8 && /(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(password)) {
        passwordError.textContent = "Password is strong";
        passwordError.style.color = "green";
        passwordError.style.display = "block";
    } else {
        passwordError.style.display = "none";
    }
});

// Real-time password match validation
document.getElementById('passwordfield2').addEventListener('input', function() {
    let password = document.getElementById('passwordfield').value;
    let password2 = this.value;
    let password2Error = document.getElementById('error-password2');
    
    if (password2.length > 0 && password !== password2) {
        password2Error.textContent = "Passwords do not match";
        password2Error.style.display = "block";
    } else if (password2.length > 0 && password === password2) {
        password2Error.textContent = "Passwords match";
        password2Error.style.color = "green";
        password2Error.style.display = "block";
    } else {
        password2Error.style.display = "none";
    }
});

////api  fetch
document.addEventListener('DOMContentLoaded', async function() {
    const container = document.getElementById('products-api');
    
    try {
        const response = await fetch('https://randomuser.me/api/?results=6');
        const data = await response.json();
        
        container.innerHTML = data.results.map(user => `
            <div class="customer-card">
                <img src="${user.picture.medium}" alt="${user.name.first}">
                <div class="customer-name">${user.name.first}</div>
                <div>${user.location.country}</div>
            </div>
        `).join('');
        
    } catch (error) {
        container.innerHTML = '<p>Loading customers...</p>';
    }
});


//cookies
document.addEventListener('DOMContentLoaded', () => {
  const banner    = document.getElementById('cookie-banner');
  const acceptBtn = document.getElementById('accept-cookies');
  const rejectBtn = document.getElementById('reject-cookies');
  // Only hide if user explicitly ACCEPTED
  if (localStorage.getItem('cookiesDecision') === 'accepted') {
    banner.style.display = 'none';
    return;
  }

  banner.classList.add('show');

  function hideBanner() {
    banner.style.transition = 'opacity 0.5s';
    banner.style.opacity = '0';
    setTimeout(() => {
      banner.style.display = 'none';
    }, 500);
  }

  acceptBtn.addEventListener('click', () => {
    localStorage.setItem('cookiesDecision', 'accepted');
    hideBanner();
  });

  rejectBtn.addEventListener('click', () => {
    localStorage.setItem('cookiesDecision', 'rejected');
    hideBanner();
  });
});
/////scroll   to top
let mybutton = document.getElementById("myBtn");

  window.onscroll = function() {
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
      mybutton.style.display = "block";
    } else {
      mybutton.style.display = "none";
    }
  };

  function topFunction() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // connect the click – add this line if you prefer onclick in JS instead of HTML
  mybutton.onclick = topFunction;

///burger menu
document.addEventListener('DOMContentLoaded', () => {
  const burger = document.getElementById('burger-menu');
  const menu   = document.getElementById('menu');  

  function toggleMenu() {
    burger.classList.toggle('close');
    menu.classList.toggle('overlay');           // ← use the variable "menu"
    document.body.classList.toggle('no-scroll');
  }

  if (burger && menu) {  // safety check
    burger.addEventListener('click', toggleMenu);

    // Close on menu link clicks
    menu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        if (menu.classList.contains('overlay')) {
          toggleMenu();
        }
      });
    });

    // Close when clicking outside (on the overlay background)
    menu.addEventListener('click', (e) => {
      if (e.target === menu) {
        toggleMenu();
      }
    });
  }
});
