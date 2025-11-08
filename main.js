const url = "https://jsonplaceholder.typicode.com/posts";

fetch(url)
  .then(response => response.json())
  .then(data => {
    const postsDiv = document.getElementById("posts");

    data.forEach(post => {
      const el = document.createElement("div");
      el.innerHTML = `
        <h1> ID: ${post.id}</h1>
        <h1>${post.title}</h1>
        <p>${post.body}</p>
        <hr>
      `;
      postsDiv.appendChild(el);
    });
  })
  .catch(error => console.log("Xatolik:", error));
