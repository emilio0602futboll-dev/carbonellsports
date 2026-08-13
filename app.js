const postsGuardados = localStorage.getItem("carbonellsports-posts");
const posts = postsGuardados ? JSON.parse(postsGuardados) : [
    {
        id: 1,
        categoria: "futbol",
        titulo: "España gana el mundial",
        cuerpo: "España se consagara como el campeon mundial de futbol frente ala seleccion albiceleste",
        autor: "Pedro miel",
        votos: 14,
        comentarios: [],
    },
    {
        id: 2,
        categoria: "baloncesto",
        titulo: "Los celtics ganan el campeonato",
        cuerpo: "Los celtics se consagara como el campeon de la liga de baloncesto frente a los lakers",
        autor: "Maria Garcia",
        votos: 20,
        comentarios: []
    },
    {
        id: 3,
        categoria: "tenis",
        titulo: "Jugador Jannik sinner gana el rolland garros ",
        cuerpo: "El jugador Jannik sinner se consagara como el campeon del torneo de tenis",
        autor: "Juan Perez",
        votos: 10,
        comentarios: []
    },
    {
        id: 4,
        categoria: "artes marciales mixtas",
        titulo: "¿Quien es mejor Jon jones o George st pierre?",
        cuerpo: "Una pregunta muy complicada pero ustes que opinan",
        autor: "Emilio  Sanchez",
        votos: 12,
        comentarios: []
    },
];

console.log(posts);

function guardarposts() {
    localStorage.setItem("carbonellsports-posts", JSON.stringify(posts));
}

const contenedorPosts = document.getElementById("posts");

function renderizarPosts(listaPosts) {
    contenedorPosts.innerHTML = "";
    listaPosts.forEach(post => {
        const tarjeta = document.createElement("article")
        tarjeta.classList.add("post");
        tarjeta.innerHTML = `
        <span class="post-categoria">${post.categoria}</span>
        <h2>${post.titulo}</h2>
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
      <input type="text" class="input-comentario" placeholder="Escribe un comentario...">
      <button class="btn-enviar-comentario">Enviar</button>
      </div>
        `;

        const btnSubir = tarjeta.querySelector(".btn-subir");
        const btnBajar = tarjeta.querySelector(".btn-bajar");
        btnSubir.addEventListener("click", () => {
            post.votos++;
            guardarposts();
            renderizarPosts(posts);
        });
        btnBajar.addEventListener("click", () => {
            post.votos--;
            guardarposts();
            renderizarPosts(posts);
        });

        const btnComentarios = tarjeta.querySelector(".btn-comentarios");
        const seccionComentarios = tarjeta.querySelector(".seccion-comentarios");
        const listaComentarios = tarjeta.querySelector(".lista-comentarios");
        const inputComentario = tarjeta.querySelector(".input-comentario");
        const btnEnviarComentario = tarjeta.querySelector(".btn-enviar-comentario");

        btnComentarios.addEventListener("click", () => {
            const visible = seccionComentarios.style.display === "block";
            seccionComentarios.style.display = visible ? "none" : "block";
        });

        post.comentarios.forEach(comentario => {
            const p = document.createElement("p");
            p.textContent = comentario;
            listaComentarios.appendChild(p);
        });

        btnEnviarComentario.addEventListener("click", () => {
            if (inputComentario.value.trim() === "") return;
            post.comentarios.push(inputComentario.value.trim());
            guardarposts();
            aplicarFiltro();
        });

        contenedorPosts.appendChild(tarjeta);
    });
}

renderizarPosts(posts);


const contenedorCategorias = document.getElementById("categorias");
const categorias = ["todos", "futbol", "baloncesto", "tenis", "artes marciales mixtas"];
function renderizarCategorias() {
    contenedorCategorias.innerHTML = "";
    categorias.forEach(cat => {
        const btn = document.createElement("button");
        btn.textContent = cat;
        btn.classList.add("btn-categorias");
        btn.addEventListener("click", () => {
            categoriaActiva = cat;
            aplicarFiltro();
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

formPublicar.addEventListener("submit", (evento) => {
    evento.preventDefault();

    const nuevoPost = {
        id: Date.now(),
        categoria: document.getElementById("input-categoria").value,
        titulo: document.getElementById("input-titulo").value,
        cuerpo: document.getElementById("input-cuerpo").value,
        autor: "tu",
        votos: 0,
        comentarios: []
    };

    posts.unshift(nuevoPost);
    guardarposts();
    aplicarFiltro();
    formPublicar.reset();
    formPublicar.style.display = "none";
});