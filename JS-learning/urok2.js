// const heading = document.querySelector('#page');
// const text = document.querySelector('.class');
// heading.textContent = "Заголовок";
// text.style.color = "green";
// text.classList.add("active");

// const LikeBtn = document.querySelector('#page');
// let cnt = 0;
// LikeBtn.addEventListener('click', () => {
//     cnt++;
//     LikeBtn.textContent = `Лайков: ${cnt}`;
// });

// const heading = document.querySelector('#page-title');
// heading.textContent = "Добро пожаловать в каталог";
// const text = document.querySelector('.status');
// const btn = document.querySelector('#toggle-btn');
// btn.addEventListener('click', () => {
//     btn.textContent = "Магазин открыт";
//     text.textContent = "Статус: открыто";
//     text.style.color = "green";
// })

// const input = document.querySelector('#note-input');
// const addBtn = document.querySelector('#add-btn');
// const list = document.querySelector('#notes-list');
// addBtn.addEventListener('click', () => {
//     const text = input.value.trim();
//     if(text != '') {
//         const li = document.createElement('li');
//         li.textContent = text;
//         list.append(li);
//         input.value = '';
//     }
// });

const input = document.querySelector('#task-input');
const btn = document.querySelector('#add-task-btn');
const list = document.querySelector('#task-list');
btn.addEventListener('click', () => {
    const text = input.value.trim();
    if(text != '') {
        const li = document.createElement('li');
        li.textContent = text;
        li.addEventListener('click', () => {
            li.classList.toggle('done');
        });
        li.addEventListener('dblclick', () => {
            li.remove();
        });
        list.append(li);
        input.value = '';
    }
});