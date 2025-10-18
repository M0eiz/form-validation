document.getElementById('passwordForm').addEventListener('submit', function (e) {
  e.preventDefault(); // prevent form submission

  const newPassword = document.getElementById('newPassword').value;
  const confirmPassword = document.getElementById('confirmPassword').value;
  const message = document.getElementById('message');

  // Validation rules
  const minLength = 9;
  const uppercaseRegex = /[A-Z]/g;
  const specialCharRegex = /[!@#$%^&*(),.?":{}|<>]/;

  const uppercaseCount = (newPassword.match(uppercaseRegex) || []).length;

  if (newPassword.length < minLength) {
    message.textContent = '❌ Password must be at least 9 characters long.';
    message.style.color = 'red';
    return;
  }

  if (uppercaseCount < 2) {
    message.textContent = '❌ Password must contain at least 2 uppercase letters.';
    message.style.color = 'red';
    return;
  }

  if (!specialCharRegex.test(newPassword)) {
    message.textContent = '❌ Password must include at least 1 special character.';
    message.style.color = 'red';
    return;
  }

  if (newPassword !== confirmPassword) {
    message.textContent = '❌ Passwords do not match.';
    message.style.color = 'red';
    return;
  }

  // Success message
  message.textContent = '✅ Password changed successfully!';
  message.style.color = 'green';

  // Optional: reset fields after success
  document.getElementById('passwordForm').reset();
});

// Change Address button
document.getElementById('changeAddressBtn').addEventListener('click', () => {
  alert('Address change feature coming soon!');
});
