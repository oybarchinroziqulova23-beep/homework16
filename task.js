const users = [
  { firstName: "Ahmad",  lastName: "Aliyev",  email: "ahmad@email.com",  password: "123456" },
  { firstName: "Madina", lastName: "Karimova",email: "madina@email.com", password: "password" },
  { firstName: "Bobur",  lastName: "Rahimov", email: "bobur@email.com",  password: "qwerty" }
];

function validateEmail(email) {
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailPattern.test(email);
}
function validateName(name) {
  return name.trim().length >= 2 && /^[a-zA-Z\s]+$/.test(name.trim());
}
function validatePassword(password) {
  return password.length >= 6;
}

const signupForm = document.getElementById('signupForm');
const loginForm  = document.getElementById('loginForm');

const el = {
  firstName: document.getElementById('firstName'),
  lastName: document.getElementById('lastName'),
  email: document.getElementById('email'),
  password: document.getElementById('password'),
  confirmPassword: document.getElementById('confirmPassword'),
  firstNameError: document.getElementById('firstNameError'),
  lastNameError: document.getElementById('lastNameError'),
  emailError: document.getElementById('emailError'),
  passwordError: document.getElementById('passwordError'),
  confirmPasswordError: document.getElementById('confirmPasswordError'),

  loginEmail: document.getElementById('loginEmail'),
  loginPassword: document.getElementById('loginPassword'),
  loginEmailError: document.getElementById('loginEmailError'),
  loginPasswordError: document.getElementById('loginPasswordError'),
};

const button = document.querySelector("button");

function showLoading(button) {
    button.innerHTML = 'Loading...';
    button.disabled = true;
}

function hideLoading(button, originalText) {
    button.innerHTML = originalText;
    button.disabled = false;
}

function setFieldError(inputEl, errorEl, message) {
  if (!inputEl || !errorEl) return;
  inputEl.classList.add('error');
  errorEl.textContent = message;
  errorEl.style.display = 'block';
}
function clearFieldError(inputEl, errorEl) {
  if (!inputEl || !errorEl) return;
  inputEl.classList.remove('error');
  errorEl.textContent = '';
  errorEl.style.display = 'none';
}

function showSuccessMessage(message) {
  const alertDiv = document.createElement('div');
  alertDiv.className = 'alert success';
  alertDiv.textContent = message;
  document.querySelector('.alert').prepend(alertDiv);
  setTimeout(() => alertDiv.remove(), 3000);
}

document.getElementById('showLogin')?.addEventListener('click', () => {
  signupForm.style.display = 'none';
  loginForm.style.display  = 'block';
});
document.getElementById('showSignup')?.addEventListener('click', () => {
  loginForm.style.display  = 'none';
  signupForm.style.display = 'block';
});


el.firstName?.addEventListener('input', () => {
  validateName(el.firstName.value) ? clearFieldError(el.firstName, el.firstNameError)
    : setFieldError(el.firstName, el.firstNameError, "You must enter the firstname...");
});
el.lastName?.addEventListener('input', () => {
  validateName(el.lastName.value)? clearFieldError(el.lastName, el.lastNameError)
    : setFieldError(el.lastName, el.lastNameError, "You must enter the lastname...");
});
el.email?.addEventListener('input', () => {
  validateEmail(el.email.value)? clearFieldError(el.email, el.emailError)
    : setFieldError(el.email, el.emailError, "Email is incorrect,please change it");
});
el.password?.addEventListener('input', () => {
  validatePassword(el.password.value)? clearFieldError(el.password, el.passwordError)
    : setFieldError(el.password, el.passwordError, "Should be least 6 length");

    if (el.confirmPassword.value.length > 0) {
    (el.password.value === el.confirmPassword.value)? clearFieldError(el.confirmPassword, el.confirmPasswordError)
      : setFieldError(el.confirmPassword, el.confirmPasswordError, "Passwords are not similar!");
  }
});

el.confirmPassword?.addEventListener('input', () => {
  (el.password.value === el.confirmPassword.value)? clearFieldError(el.confirmPassword, el.confirmPasswordError)
    : setFieldError(el.confirmPassword, el.confirmPasswordError, "Passwords are not similar!");
});


signupForm?.addEventListener('submit', function(e) {
  e.preventDefault();
  let isValid = true;

  if (!validateName(el.firstName.value)) {
    setFieldError(el.firstName, el.firstNameError, "You must entxer the firstname at least 2");
    isValid = false;
  } else {
    clearFieldError(el.firstName, el.firstNameError);
  }


  if (!validateName(el.lastName.value)) {
    setFieldError(el.lastName, el.lastNameError, "You must entxer the lastname at least 2");
    isValid = false;
  } else {
    clearFieldError(el.lastName, el.lastNameError);
  }


  if (!validateEmail(el.email.value)) {
    setFieldError(el.email, el.emailError, "Email is incorrect, please change it");
    isValid = false;
  } else {
    clearFieldError(el.email, el.emailError);
  }


  if (!validatePassword(el.password.value)) {
    setFieldError(el.password, el.passwordError, "Should be least 6 length");
    isValid = false;
  } else {
    clearFieldError(el.password, el.passwordError);
  }



  if (el.password.value !== el.confirmPassword.value) {
    setFieldError(el.confirmPassword, el.confirmPasswordError, "Passwords are not similar!");
    isValid = false;
  } else {
    clearFieldError(el.confirmPassword, el.confirmPasswordError);
  }

  const existingUser = users.find(u => u.email === el.email.value.trim());
  if (existingUser) {
    setFieldError(el.email, el.emailError, "This email already exist!");
    isValid = false;
  }

  if (!isValid) return;
  users.push({
    firstName: el.firstName.value.trim(),
    lastName: el.lastName.value.trim(),
    email: el.email.value.trim(),
    password: el.password.value
  });

  [el.firstName, el.lastName, el.email, el.password, el.confirmPassword].forEach((inp, i) => {
    const errs = [el.firstNameError, el.lastNameError, el.emailError, el.passwordError, el.confirmPasswordError];
    clearFieldError(inp, errs[i]);
  });
  
  signupForm.reset();
  showSuccessMessage("Your account successfully created!");
});

el.loginEmail?.addEventListener('input', () => {
  validateEmail(el.loginEmail.value)
    ? clearFieldError(el.loginEmail, el.loginEmailError)
    : setFieldError(el.loginEmail, el.loginEmailError, "Email is incorrect,please change it!");
});
el.loginPassword?.addEventListener('input', () => {
  el.loginPassword.value.trim().length > 0
    ? clearFieldError(el.loginPassword, el.loginPasswordError)
    : setFieldError(el.loginPassword, el.loginPasswordError, "You must enter the password!");
});

loginForm?.addEventListener('submit', function(e){
  e.preventDefault();
  let check = true;

  if (!validateEmail(el.loginEmail.value)) {
    setFieldError(el.loginEmail, el.loginEmailError, "Email noto'g'ri formatda");
    check = false;
  } else {
    clearFieldError(el.loginEmail, el.loginEmailError);

  if (el.loginPassword.value.trim().length === 0) {
    setFieldError(el.loginPassword, el.loginPasswordError, "Parol kiritilishi shart");
    check = false;
  } else {
    clearFieldError(el.loginPassword, el.loginPasswordError);
  }
  if (!check) return;

  const user = users.find(u => u.email === el.loginEmail.value.trim());
  if (!user) {
    setFieldError(el.loginEmail, el.loginEmailError, "Your account not exist!");
    clearFieldError(el.loginPassword, el.loginPasswordError);
    return;
  }

  if (user.password !== el.loginPassword.value) {
    setFieldError(el.loginPassword, el.loginPasswordError, "Password is incorrect!");
    clearFieldError(el.loginEmail, el.loginEmailError);
    return;
  }

  clearFieldError(el.loginEmail, el.loginEmailError);
  clearFieldError(el.loginPassword, el.loginPasswordError);
//   showSuccessMessage("You can enter successfully!");
  loginForm.reset();
  showSuccessMessage("You can enter successfully!");
}
});

async function signupAPI(userData) {
    try {
        const response = await fetch('https://682f107d746f8ca4a47fa71c.mockapi.io/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(userData)
        });

        const data = await response.json();

        if(data.success) {
            showSuccessMessage('Muvaffaqiyatli ro\'yxatdan o\'tdingiz!');
        } else {
            showErrorMessage(data.message || 'Xatolik yuz berdi');
        }
    } catch (error) {
        showErrorMessage('Server bilan bog\'lanishda xatolik');
    }
}


async function loginAPI(credentials) {
    try {
        const response = await fetch('https://682f107d746f8ca4a47fa71c.mockapi.io/products', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(credentials)
        });

        const data = await response.json();

        if(data.success) {
            // Token ni saqlash (faqat real environment da)
            // localStorage.setItem('token', data.token);
            showSuccessMessage('Muvaffaqiyatli kirdingiz!');
        } else {
            showErrorMessage('Email yoki parol noto\'g\'ri');
        }
    } catch (error) {
        showErrorMessage('Server bilan bog\'lanishda xatolik');
    }
}

signupAPI()
loginAPI()
