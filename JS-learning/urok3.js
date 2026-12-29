// const getPosts = async () => {
//     const responce = await fetch('https://jsonplaceholder.typicode.com/posts');
//     const posts = await responce.json();
//     console.log(posts.length);
//     console.log(posts[0].title);
//     posts.slice(0, 5).forEach(post => {
//         console.log(post.title);
//     });
// };
// getPosts();

// const btn = document.querySelector("#load-users-btn");
// const message = document.querySelector("#error-msg");
// const list = document.querySelector("#users-list");

// const fetchUsers = async() => {
//     try {
//         const responce = await fetch("https://jsonplaceholder.typicode.com/users");
//         if(!responce.ok) {
//             throw new Error(`Ошибка: ${responce.status}`);
//         }
//         const users = await responce.json();
//         list.innerHTML = '';
//         users.forEach(element => {
//             const li = document.createElement('li');
//             li.textContent = `${element.name} - ${element.email}`;
//             list.append(li);
//         });
//     }catch(error) {
//         console.log("Не удалось открыть страницу:", error.message);
//         }
// };
// btn.addEventListener('click', () => {
//     fetchUsers();
// });

const title = document.querySelector("#post-title");
const btn = document.querySelector("#create-post-btn");
const postInput = document.querySelector("#post-status");

const sendPost = async () => {
    const text = title.value.trim();
    if (text === '') {
        return
    }
        try {
            const responce = await fetch('https://jsonplaceholder.typicode.com/posts', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    title:text,
                    userId: 1
                })
            });
            const data = await responce.json();
            postInput.textContent = `Пост опубликован! Присвоен ID: ${data.id}`;
            title.value = '';
        }
        catch(error) {
            postInput.textContent = "Ошибка при публикации поста";
        }
    };

btn.addEventListener('click', () => {
    sendPost();
})