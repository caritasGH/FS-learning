console.log("Задание №1:");
const isAutorized = true;
const userBalance = 1800;
const subscriptionPrice = 1500;
if (isAutorized && userBalance >= subscriptionPrice) {
    console.log(`Подписка оформлена! На вашем счете осталось ${userBalance - subscriptionPrice} руб.`);
}
else if (!isAutorized) {
    console.log("Ошибка: войдите в аккаунт");
}
else {
    console.log("Недостаточно средств");
}

console.log("Задание №2:");
const warehouse = [
    {title: "Монитор", price: 22000, count: 4},
    {title: "Клавиатура", price: 3500, count: 0},
    {title: "Мышь", price: 1800, count: 12},
    {title: "Веб-камера", price: 4200, count: 0}
];
const isHave = warehouse.filter((item) => item.count > 0);
const vivod = isHave.map((item) => `${item.title} - в наличии: ${item.count} шт.`);
console.log(vivod);

console.log("Задание №3:");
const dayOrders = [
    {id: 1, total: 1200, status: "completed"},
    {id: 2, total: 4500, status: "canceled"},
    {id: 3, total: 3100, status: "completed"},
    {id: 4, total: 800, status: "completed"}
];
const isCompleted = dayOrders.filter((item) => item.status === "completed");
const total = isCompleted.reduce((sum, price) => sum + price.total, 0);
console.log(total);

console.log("Задание №4:");
const staff =[
    {id:10, name: "Артем", role: "Frontend", salary:120000},
    {id: 20, name: "Марина", role: "Backend", salary: 140000},
    {id: 30, name: "Игорь", role: "Designer", salary: 95000}
];
const getEmployeeCard = (list, employeeId) => {
    const found = list.find((item) => item.id === employeeId);
    if (found) {
        const {name, role, salary} = found;
        return `Сотрудник: ${name} | Должность: ${role} | Зарплата: ${salary}`;
    }
    else {
        return "Сотрудник не найден";
    }
}
console.log(getEmployeeCard(staff, 20));
console.log(getEmployeeCard(staff, 99));

console.log("Задание №5:");
const deliveryCart = [
    { name: "Книга", weight: 0.5, isFragile: false },
    { name: "Ваза", weight: 1.2, isFragile: true },
    { name: "Плед", weight: 1.8, isFragile: false }
];
const hasFragile = deliveryCart.some((item) => item.isFragile);
let sumWeigth = 0;
for(let i = 0; i < deliveryCart.length; i++) {
    sumWeigth += deliveryCart[i].weight;
}
console.log(`Общий вес: ${sumWeigth}, Хрупкий груз: ${hasFragile}`);