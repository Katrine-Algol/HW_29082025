/*
Напишите программу, которая генерирует случайным образом новый пароль, состоящий из 8 чисел (параметром можно задавать длину) и возвращает результат. По желанию, доработайте функцию: сделать генератор паролей из латинских символов, целых чисел и спец.символов: _-&*^$#@+; минимум один большой символ, одна цифра, один спец.символ.
*/

function createPassword (length = 0) {
  let password = '';
  for(let i = 0; i < length; i++) {
    let randomDigit = Math.floor(Math.random() * (9 - 0) + 0);
    password += randomDigit;
  }

  return password;
  
}

console.log(createPassword(length = 8));