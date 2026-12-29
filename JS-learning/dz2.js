console.log("Задание №1:");
const minus = document.querySelector("#minus-btn");
const plus = document.querySelector("#plus-btn");
const cnt = document.querySelector("#count-val");

let count = 1;
plus.addEventListener('click', () => {
    count ++;
    cnt.textContent = count;
});
minus.addEventListener('click', () => {
    if(count > 1) {
        count --;
        cnt.textContent = count;
    }
});

console.log("Задание №2:");
const body = document.querySelector('body');
const theme = document.querySelector('#theme-btn');

theme.addEventListener('click', () => {
    body.classList.toggle('dark-theme');
    if(body.classList.contains('dark-theme')) {
    theme.textContent = "Включить светлую тему";
}
    else {
        theme.textContent = "Включить темную тему";
    }
});

console.log("Задание №3:");
const input = document.querySelector("#tweet-input");
const char = document.querySelector("#char-count");
let cnt3 = 0;

input.addEventListener('input', () => {
    cnt3 = input.value.length;
    char.textContent = cnt3;
    if(cnt3 > 20) {
        char.style.color = "red";
    }
    else {
        char.style.color = "black";
    }
});

console.log("Задание №4:");
const num1 = document.querySelector("#num1");
const num2 = document.querySelector("#num2");
const calc = document.querySelector("#calc-btn");
const res = document.querySelector("#calc-result");
calc.addEventListener('click', () => {
    let num3 = Number(num1.value) + Number(num2.value);
    res.textContent = `Результат: ${num3}`;
});

console.log("Задание №5:");
const msg = document.querySelector("#msg-input");
const send = document.querySelector("#send-btn");
const chat = document.querySelector("#chat-list");

send.addEventListener('click', () => {
    if(msg.value.trim() != '') {
        const li = document.createElement('li');
        li.textContent = msg.value;
        const delBtn = document.createElement('button');
        delBtn.textContent = "Удалить";
        delBtn.addEventListener('click', () => {
            li.remove();
        })
        li.append(delBtn);
        chat.append(li);
        msg.value = '';
    }
})