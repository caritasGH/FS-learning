const cart = [
    {title: "Кроссовки", price: 4500, count: 1},
    {title: "Носки", price: 300, count: 3},
    {title: "Футболка", price: 1500, count: 2}
];

console.log("Задание №1:");
let sum = 0;
for(let i = 0; i < cart.length; i++) {
    sum += cart[i].price * cart[i].count;  
}
console.log(sum);

const total = cart.reduce((sum, item) => sum + (item.price * item.count), 0);
console.log(total);

console.log("Задание №2:");
const accounts = [
    {id: 101, login: "alex_dev", isBanned: false, balance: 500},
    {id: 102, login: "spammer99", isBanned: true, balance: 0},
    {id: 103, login: "maria_pro", isBanned: false, balance: 2400}
]
const user = accounts.find((user) => user.id === 103);
console.log(user.login);

const banUsers = accounts.some((user) => user.isBanned == true);
console.log(banUsers);

console.log("Задание №3: ");
const analyzeGrades = (grades) => {
    const sumGrades = grades.reduce((sum, num) => sum + num, 0);
    const avg = (sumGrades / grades.length).toFixed(1);
    return `Средний балл ${avg}`;
}
console.log(analyzeGrades([5, 4, 3, 2, 1]));
console.log(analyzeGrades([5, 5, 3, 4, 5, 2, 1]));