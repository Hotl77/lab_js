const form = document.getElementById('addForm');
const passwordListDiv = document.getElementById('passwordList');
const generateBtn = document.getElementById('generateBtn');

const STORAGE_KEY = 'passwords';

function loadPasswords() {
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  displayPasswords(data);
}


function displayPasswords(data) {
  if (data.length === 0) {
    passwordListDiv.innerHTML = '<p>Нет сохранённых паролей.</p>';
    return;
  }

  const table = document.createElement('table');
  const header = document.createElement('tr');
  ['Логин', 'Пароль', 'URL'].forEach(text => {
    const th = document.createElement('th');
    th.textContent = text;
    header.appendChild(th);
  });
  table.appendChild(header);

  data.forEach(entry => {
    const row = document.createElement('tr');

    ['login', 'password', 'url'].forEach(key => {
      const td = document.createElement('td');
      td.textContent = entry[key];
      row.appendChild(td);
    });

    table.appendChild(row);
  });

  passwordListDiv.innerHTML = '';
  passwordListDiv.appendChild(table);
}


function generatePassword(length) {
  const charset = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%^&*()_+-=[]{}|;:,.<>?";
  let password = "";
  for (let i = 0; i < length; i++) {
    password += charset.charAt(Math.floor(Math.random() * charset.length));
  }
  return password;
}


generateBtn.onclick = () => {
  const length = parseInt(document.getElementById('length').value);
  const pwd = generatePassword(length);
  document.getElementById('password').value = pwd;
};


form.onsubmit = (e) => {
  e.preventDefault();

  const login = document.getElementById('login').value.trim();
  const password = document.getElementById('password').value.trim();
  const url = document.getElementById('url').value.trim();

  if (!login || !password) {				
    alert('Пожалуйста, введите логин и пароль');
    return;
  }

  const newEntry = { login, password, url };

  
  const data = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');

  data.push(newEntry);

  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));

  form.reset();
  loadPasswords();
};

let deferredPrompt;

window.addEventListener('beforeinstallprompt', (e) => {
  e.preventDefault(); 
  deferredPrompt = e; 
  document.getElementById('installBtn').style.display = 'block';
});

document.getElementById('installBtn').addEventListener('click', () => {
  // показываем диалог установки
  deferredPrompt.prompt();

  // ждем результата
  deferredPrompt.userChoice.then((choiceResult) => {
    if (choiceResult.outcome === 'accepted') {
      console.log('Пользователь установил приложение');
    } else {
      console.log('Пользователь отменил установку');
    }
    deferredPrompt = null; // сбрасываем
    document.getElementById('installBtn').style.display = 'none'; // скрываем кнопку
  });
});

loadPasswords();