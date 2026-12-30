// const btn = document.querySelector("#load-todos-btn");
// const list = document.querySelector("#todos-list");

// const getPost = async () => {
//     try {
//         const responce = await fetch('https://jsonplaceholder.typicode.com/todos');
//         if(!responce.ok) {
//             throw new Error(`Ошибка: ${responce.status}`);
//         }
//         const users = await responce.json();
//         list.innerHTML = '';
//         const todos = users.filter((item) => item.completed === true);
//         todos.slice(0,10).forEach(element => {
//             const li = document.createElement('li');
//             li.textContent = element.title;
//             list.append(li)
//         });
//     }
//     catch(error) {
//         console.log("Ошибка: ", error.message);
//     }
// }

// btn.addEventListener('click', () => {
//     getPost();
// });

// const btn = document.querySelector("#find-user-btn");
// const input = document.querySelector("#user-id-input");
// const info = document.querySelector("#user-info");

// const getUser = async () => {
//     const user = input.value.trim();
//     try {
//         const responce = await fetch(`https://jsonplaceholder.typicode.com/users/${user}`)
//         if(!responce.ok) {
//             throw new Error(`Ошибка: ${responce.status}`);
//         }
//         const ids = await responce.json();
//         info.textContent = `Имя: ${ids.name} | Город: ${ids.address.city} | Телефон: ${ids.phone}`;
//     }
//     catch(error) {
//         info.textContent = "Пользователь с таким ID не найден";
//     }
// }

// btn.addEventListener('click', () => {
//     getUser();
// })

// const loadBtn = document.querySelector("#load-albums-btn");
// const load = document.querySelector("#loading-status")
// const list = document.querySelector("#albums-list");


// const albums = async () => {
//     load.textContent = "Загрузка данных...";
//     const responce = await fetch('https://jsonplaceholder.typicode.com/albums');
//     const title = await responce.json();
//     title.slice(0,5).forEach(item => {
//         const li = document.createElement('li');
//         li.textContent = item.title;
//         list.append(li);
        
//     });
//     load.textContent = '';
// };

// loadBtn.addEventListener('click', () => {
//     albums();
// });

// const name1 = document.querySelector("#comment-name");
// const text = document.querySelector("#comment-text");
// const sendBtn = document.querySelector("#send-comment-btn");
// const list = document.querySelector("#comments-list");

// const sendComments = async () => {
//     const nameVal = name1.value.trim();
//     const textVal = text.value.trim();

//     if (nameVal === '' || textVal === '') {
//         return;
//     }
//     const responce = await fetch('https://jsonplaceholder.typicode.com/comments', {
//         method: 'POST',
//         headers: {
//             'Content-Type': 'application/json'
//         },
//         body: JSON.stringify({
//             name: nameVal,
//             body: textVal,
//             postId: 1
//         })
//     });
//     const result = await responce.json();
//     const li = document.createElement('li');
//     li.textContent = `${result.name}: ${result.body} (ID: ${result.id})`;
//     list.append(li);
//     name1.value = '';
//     text.value = '';
// }

// sendBtn.addEventListener('click', sendComments);

const analyzeUsersPosts = async () => {
    const responce = await fetch('https://jsonplaceholder.typicode.com/posts');
    const res = await responce.json();
    const cntPosts = res.filter((item) => item.userId === 3);
    console.log(`Пользователь №3 написал ${cntPosts.length} постов`);
}

analyzeUsersPosts();