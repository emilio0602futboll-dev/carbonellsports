const API_URL = "https://carbonellsports-backend.onrender.com";
let posts = [];

async function cargarPosts() {
  const respuesta = await fetch(`${API_URL}/posts`);
  posts = await respuesta.json();
  renderizarPosts(posts);
}

cargarPosts();


const contenedorPosts = document.getElementById("posts");

function renderizarPosts(listaPosts) {
    contenedorPosts.innerHTML = "";
    listaPosts.forEach(post => {
        const tarjeta = document.createElement("article")
        tarjeta.classList.add("post");
        tarjeta.innerHTML = `
        <span class="post-categoria">${post.categoria}</span>
        <h2>${post.titulo}</h2>
        ${post.imagen ? `<img src="${post.imagen}" alt="${post.titulo}" class="post-imagen">` : ''}
        <p>${post.cuerpo}</p>
        <div class="post-meta">
        <span>Publicado por: ${post.autor}</span>
        <div class="votos">
        <button class="btn-subir">▲</button>
    <span class="contador-votos">${post.votos}</span>
    <button class="btn-bajar">▼</button>
    </div>
    </div>
    <button class="btn-comentarios">💬 ${post.comentarios.length} comentarios</button>
    <div class="seccion-comentarios" style="display: none;">
      <div class="lista-comentarios"></div>
      <input type="text" class="input-autor-comentario" placeholder="Tu nombre">
      <input type="text" class="input-comentario" placeholder="Escribe un comentario...">
      <button class="btn-enviar-comentario">Enviar</button>
      </div>
        `;

        const btnSubir = tarjeta.querySelector(".btn-subir");
        const btnBajar = tarjeta.querySelector(".btn-bajar");

        btnSubir.addEventListener("click", async () => {
            const respuesta = await fetch(`${API_URL}/posts/${post.id}/votos`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ direccion: 1 })
            });
            const postActualizado = await respuesta.json();
            post.votos = postActualizado.votos;
            renderizarPosts(posts);
        });

        btnBajar.addEventListener("click", async () => {
            const respuesta = await fetch(`${API_URL}/posts/${post.id}/votos`, {
                method: "PATCH",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ direccion: -1 })
            });
            const postActualizado = await respuesta.json();
            post.votos = postActualizado.votos;
            renderizarPosts(posts);
        });

        const btnComentarios = tarjeta.querySelector(".btn-comentarios");
        const seccionComentarios = tarjeta.querySelector(".seccion-comentarios");
        const listaComentarios = tarjeta.querySelector(".lista-comentarios");
        const inputComentario = tarjeta.querySelector(".input-comentario");
        const inputAutorComentario = tarjeta.querySelector(".input-autor-comentario");
        const btnEnviarComentario = tarjeta.querySelector(".btn-enviar-comentario");

        btnComentarios.addEventListener("click", () => {
            const visible = seccionComentarios.style.display === "block";
            seccionComentarios.style.display = visible ? "none" : "block";
        });

       post.comentarios.forEach(comentario => {
    const p = document.createElement("p");
    p.textContent = `${comentario.autor}: ${comentario.texto}`;
    listaComentarios.appendChild(p);
});

        btnEnviarComentario.addEventListener("click", async () => {
            if (inputComentario.value.trim() === "") return;
            const respuesta = await fetch(`${API_URL}/posts/${post.id}/comentarios`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ 
    autor: inputAutorComentario.value.trim() || "anónimo",
    texto: inputComentario.value.trim() 
                })
            });
            const postActualizado = await respuesta.json();
            post.comentarios = postActualizado.comentarios;
            aplicarFiltro();
        });

        contenedorPosts.appendChild(tarjeta);
    });
}


const contenedorCategorias = document.getElementById("categorias");
const categorias = [
  { id: "todos", nombre: "Todos", icono: "🏠" },
  { id: "futbol", nombre: "Fútbol", icono: "⚽" },
  { id: "baloncesto", nombre: "Baloncesto", icono: "🏀" },
  { id: "tenis", nombre: "Tenis", icono: "🎾" },
  { id: "artes marciales mixtas", nombre: "MMA", icono: "🥋" },
  { id: "noticias", nombre: "Noticias", icono: "📰" }
];
function renderizarCategorias() {
    contenedorCategorias.innerHTML = "";
    categorias.forEach(cat => {
        const btn = document.createElement("button");
        btn.innerHTML = `<span class="btn-categoria-icono">${cat.icono}</span> ${cat.nombre}`;
        btn.classList.add("btn-categorias");
        if (cat.id === categoriaActiva) {
            btn.classList.add("activo");
        }
        btn.addEventListener("click", () => {
            categoriaActiva = cat.id;
            aplicarFiltro();
            renderizarCategorias();
        });
        contenedorCategorias.appendChild(btn);
    });
}

let categoriaActiva = "todos";

function aplicarFiltro() {
    if (categoriaActiva === "todos") {
        renderizarPosts(posts);
    } else {
        const filtrados = posts.filter(post => post.categoria === categoriaActiva);
        renderizarPosts(filtrados);
    }
}

renderizarCategorias();


const btnPublicar = document.getElementById("btn-publicar");
const formPublicar = document.getElementById("form-publicar");

btnPublicar.addEventListener("click", () => {
    formPublicar.style.display = formPublicar.style.display === "none" ? "block" : "none";
});

formPublicar.addEventListener("submit", async (evento) => {
    evento.preventDefault();

    const respuesta = await fetch(`${API_URL}/posts`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            categoria: document.getElementById("input-categoria").value,
            titulo: document.getElementById("input-titulo").value,
            cuerpo: document.getElementById("input-cuerpo").value,
            autor: document.getElementById("input-autor").value
        })
    });
    const nuevoPost = await respuesta.json();

    posts.unshift(nuevoPost);
    aplicarFiltro();
    formPublicar.reset();
    formPublicar.style.display = "none";
});
