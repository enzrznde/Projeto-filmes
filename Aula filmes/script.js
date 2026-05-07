function iniciarPagina() {
    buscarGeneros();
}

const TOKEN = "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiIyNGI2MDRhOGRkMmRkOWY5OGIwNDdkYzRmNWRlYTMwNyIsIm5iZiI6MTc3NzU1OTUzMS41NjQ5OTk4LCJzdWIiOiI2OWYzNjdlYjZkNDY1NTZkOGViNzIxN2YiLCJzY29wZXMiOlsiYXBpX3JlYWQiXSwidmVyc2lvbiI6MX0.7npxWyEU6UXnx4APUvFFLrAUtpMmatya1bbelWCNzKY";

const URL_FILMES =
    "https://api.themoviedb.org/3/movie/now_playing?language=pt-BR&page=1";

const URL_GENEROS =
    "https://api.themoviedb.org/3/genre/movie/list?language=pt-BR";

const IMG_URL = "https://image.tmdb.org/t/p/w500";

const listaFilmes = document.getElementById("listaFilmes");
const mensagem = document.getElementById("mensagem");
const campoPesquisa = document.getElementById("campoPesquisa");

let todosFilmes = [];
let mapaGeneros = {};

const opcoes = {
    method: "GET",
    headers: {
        accept: "application/json",
        Authorization: `Bearer ${TOKEN}`
    }
};

async function buscarGeneros() {

        const resposta = await fetch(URL_GENEROS, opcoes);
        const dados = await resposta.json();

        console.log("Gêneros:", dados);

        dados.genres.forEach(genero => {
            mapaGeneros[genero.id] = genero.name;
        });

        buscarFilmes();
}

async function buscarFilmes() {


        const resposta = await fetch(URL_FILMES, opcoes);
        const dados = await resposta.json();

        console.log("Filmes:", dados.results);

        todosFilmes = dados.results;

        mostrarFilmes(todosFilmes);

}

function mostrarFilmes(filmes) {

    listaFilmes.innerHTML = "";

    if (filmes.length === 0) {
        mensagem.innerHTML = "Nenhum filme encontrado.";
        return;
    }

    mensagem.innerHTML = "";

    filmes.forEach(filme => {

        const nomesGeneros = filme.genre_ids.map(id => {
            return mapaGeneros[id];
        }).join(", ");

        const poster = filme.poster_path
            ? `${IMG_URL}${filme.poster_path}`
            : null;

        listaFilmes.innerHTML += `
            <div class="filme">

                <h2>${filme.title}</h2>

                ${
                    poster
                    ? `<img src="${poster}" alt="${filme.title}">`
                    : `<div class="sem-poster">Sem imagem</div>`
                }


                <p class="generos">
                    (${nomesGeneros})
                </p>

                <p>
                    ${filme.overview || "Sem descrição disponível."}
                </p>

            </div>
        `;
    });
}

campoPesquisa.addEventListener("input", () => {

    const texto = campoPesquisa.value.toLowerCase();

    const filmesFiltrados = todosFilmes.filter(filme => {

        const titulo = filme.title.toLowerCase();

        const descricao = filme.overview
            ? filme.overview.toLowerCase()
            : "";

        return titulo.includes(texto) ||
               descricao.includes(texto);
    });

    mostrarFilmes(filmesFiltrados);
});

iniciarPagina();
