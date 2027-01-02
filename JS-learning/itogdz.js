// console.log("Задание №1:");
// const convertCurrency = (rubAmount, rate) => {
//     if(rubAmount <= 0) {
//         console.log("Сумма должна быть больше 0");
//     }
//     else {
//         const kurs = rubAmount / rate;
//         const res = (kurs * 0.98).toFixed(2);
//         console.log(`К выдаче: ${res} y.e`);
//     }
// };
// convertCurrency(2000, 100);

// console.log("Задание №2:");
// const items = [
//     {name: "Стол", price: 8000, inStock: true},
//     {name: "Стул", price: 2500, inStock: true},
//     {name: "Шкаф", price: 15000, inStock: false},
//     {name: "Кресло", price: 6500, inStock: true}
// ];
// const inStock = items.filter((item) => item.inStock === true && item.price > 5000);
// const res = inStock.map((item) => console.log(`Массив названий: ${item.name}`));

// console.log("Задание №3:");
// const tasks = [
//     { title: "Верстка", hours: 10, rate: 1000 },
//     { title: "Логика JS", hours: 15, rate: 1500 },
//     { title: "Тесты", hours: 5, rate: 800 }
// ];
// const total = tasks.reduce((sum, works) => sum + works.hours * works.rate, 0);
// console.log(`Общая стоимость работ: ${total}`);

// console.log("Задание №4:");
// const clients = [
//     { id: 1, fullName: "Олег Смирнов", city: "Казань", vip: false },
//     { id: 2, fullName: "Анна Волкова", city: "Москва", vip: true }
// ];
// const getClientInfo = (list, id) => {
//     const found = list.find((client) => client.id === id);
//     if(found) {
//         const {fullName, city, vip} = found;
//         console.log(`Клиент: ${found.fullName}, Город: ${found.city}, VIP: ${found.vip}`);
//     }
//     else {
//         console.log("Клиент не найден");
//     }
// };
// getClientInfo(clients, 1);
// getClientInfo(clients, 3);

// console.log("Задание №5:");
// const users = [{ login: "admin", passLength: 12 }, { login: "guest", passLength: 4 }];
// const password = users.some((par) => par.passLength < 6);
// console.log(password);

// console.log("Задание №6:");
// const printTable = (num) => {
//     for(let i = 1; i < 11; i++) {
//         console.log(`${num} * ${i} = ${num * i}`);
//     }
// };
// printTable(10);

// console.log("Блок 2");
// console.log("Задание 1:");
// const btnSpoiler = document.querySelector("#spoiler-btn");
// const textSecr = document.querySelector("#secret-text");

// btnSpoiler.addEventListener('click', () => {
//     textSecr.classList.toggle('hidden');
// });

// console.log("Задание №2:");
// const num1 = document.querySelector("#price-input");
// const num2 = document.querySelector("#discount-input");
// const textTot = document.querySelector("#final-price");
// const calculate = () => {
//     const price = Number(num1.value);
//     const discount = Number(num2.value);
//     const result = (price - (price * discount / 100));
//     textTot.textContent = `Итого: ${result}`;
// };
// num1.addEventListener('input', calculate);
// num2.addEventListener('input', calculate);

// console.log("Задание №3:");

// const red = document.querySelector("#red");
// const yellow = document.querySelector("#yellow");
// const green = document.querySelector("#green");
// const circle = document.querySelector("#circle");

// red.addEventListener('click', () => {
//     circle.style.backgroundColor = "red";
// });
// yellow.addEventListener('click', () => {
//     circle.style.backgroundColor = "yellow";
// });
// green.addEventListener('click', () => {
//     circle.style.backgroundColor = "green";
// });

// console.log("Задание №4:");
// const btnTag = document.querySelector("#add-tag");
// const inputTag = document.querySelector("#tag-input");
// const tagsBox = document.querySelector("#tags-box");

// btnTag.addEventListener('click', () => {
//     const span = document.createElement('span');
//     span.textContent = "#" + inputTag.value;
//     span.style.marginRight = "10px";
//     tagsBox.append(span);
//     inputTag.value = '';
// });

// console.log("Задание №5:");
// const div = document.querySelector(".product-card");
// const btn = document.querySelector(".delete-card");

// btn.addEventListener('click', () => {
//     div.remove();
// })

// console.log("Блок 3");
// console.log("Задание №1:");
// const btnLoad = document.querySelector("#load-photos");
// const list = document.querySelector("#photos-list");

// const LoadPhotos = async () => {
//     const responce = await fetch("https://jsonplaceholder.typicode.com/photos");
//     const photos = await responce.json();
//     photos.slice(0,5).forEach(element => {
//         const li = document.createElement('li');
//         li.textContent = element.title;
//         list.append(li);
//     });
// };

// btnLoad.addEventListener('click', () => {
//     LoadPhotos();
// });

// console.log("Задание №2:");
// const inputID = document.querySelector("#post-num");
// const btnPost = document.querySelector("#find-post");
// const box = document.querySelector("#post-box");

// const FindPost = async () => {
//     try {
//         const id = inputID.value
//         const responce = await fetch(`https://jsonplaceholder.typicode.com/posts/${id}`);
//         const posts = await responce.json();
//         box.innerHTML = `
//         <h3>${posts.title}</h3>
//         <p>${posts.body}</p>`;
//     }
//     catch(error) {
//         box.textContent = "Пост не найден";
//     }
// };

// btnPost.addEventListener('click', () => {
//     FindPost();
// });

// console.log("Задание №3:");
// const inputText = document.querySelector("#new-todo-text");
// const btnSave = document.querySelector("#save-todo");
// const todoResponde = document.querySelector("#todo-responce");

// const SaveTasks = async () => {
//     try {
//         const responce = await fetch("https://jsonplaceholder.typicode.com/todos", {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json'
//             },
//             body: JSON.stringify({
//                 title: inputText.value.trim(),
//                 completed: false,
//                 userId: 1
//             })
//         });
//         const tasks = await responce.json();
//         todoResponde.textContent = `Задача сохранена под номером: ${tasks.id}`;
//         inputText.value = '';
//     }
//     catch(error) {
//         todoResponde.textContent = "Ошибка";
//     }
// };

// btnSave.addEventListener('click', () => {
//     SaveTasks();
// })

console.log("Задание №5:");
const constUserComoleted = async (userId) => {
    const responce = await fetch("https://jsonplaceholder.typicode.com/todos");
    const users = await responce.json();
    const filtering = users.filter((item) => item.userId === userId && item.completed === true);
    console.log(`Пользователь №${userId} выполнил ${filtering.length} задач`);
};

constUserComoleted(2);