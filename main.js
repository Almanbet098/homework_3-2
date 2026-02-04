let correctPassword = "Пятнадцать";

while (true) {
  let userPassword = prompt("Введите пароль");

  if (userPassword === null) {
    alert("Введите пароль!");
  } else if (userPassword.length < 5) {
    alert("Пароль должен быть не менее 5 символов");
  } else if (userPassword === correctPassword) {
    alert("Вы вошли в систему");
    break;
  } else {
    alert("Неверный пароль!");
  }
}
