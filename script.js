const pelicula = [
  {
    titulo: "Spider-Man",
    imagen: "imagenes/images (2).jpg",
    genero: "Acción",
    rating: 9.0,
    sinopsis: "Peter Parker obtiene poderes arácnidos y debe aprender a ser un héroe."
  },
  {
    titulo: "Avengers",
    imagen: "imagenes/images (6).jpg",
    genero: "Acción",
    rating: 8.7,
    sinopsis: "Un grupo de superhéroes se une para salvar a la Tierra de una invasión."
  },
  {
    titulo: "The Notebook",
    imagen: "imagenes/images.jpg",
    genero: "Romance",
    rating: 8.4,
    sinopsis: "Dos jóvenes de clases sociales distintas viven un amor inolvidable."
  },
  {
    titulo: "La La Land",
    imagen: "imagenes/imagen2.jpg",
    genero: "Musical",
    rating: 9.1,
    sinopsis: "Un músico de jazz y una actriz se enamoran mientras buscan el éxito."
  },
  {
    titulo: "Si la vida te da mandarinas",
    imagen: "imagenes/images (4).jpg",
    genero: "Drama",
    rating: 8.6,
    sinopsis: "Dos granjeros protegen su cosecha en medio de una guerra regional."
  },
  {
    titulo: "Mujercitas",
    imagen: "imagenes/images (7).jpg",
    genero: "Drama",
    rating: 8.8,
    sinopsis: "Cuatro hermanas crecen y buscan su propio camino en el siglo XIX."
  },
  {
    titulo: "10 Things I Hate About You",
    imagen: "imagenes/images (5).jpg",
    genero: "Comedia",
    rating: 8.9,
    sinopsis: "Un chico paga para salir con una joven rebelde y termina enamorado."
  },
  {
    titulo: "El Conjuro",
    imagen: "imagenes/images (12).jpg",
    genero: "Terror",
    rating: 8.1,
    sinopsis: "Investigadores paranormales ayudan a una familia acosada por demonios."
  },
  {
    titulo: "Mamma Mia!",
    imagen: "imagenes/images (9).jpg",
    genero: "Musical",
    rating: 8.5,
    sinopsis: "Una novia invita a tres exnovios de su madre para saber quién es su padre."
  },
  {
    titulo: "Spider-Man: No Way Home",
    imagen: "imagenes/images (1).jpg",
    genero: "Acción",
    rating: 7.8,
    sinopsis: "Peter altera el multiverso y debe enfrentar a villanos de otras realidades."
  },
  {
    titulo: "Los Juegos del Hambre",
    imagen: "imagenes/images (11).jpg",
    genero: "Ciencia Ficción",
    rating: 9.1,
    sinopsis: "Katniss compite en un torneo a muerte televisado para salvar a su hermana."
  },
  {
    titulo: "500 Days with Summer",
    imagen: "imagenes/images (10).jpg",
    genero: "Romance",
    rating: 9.0,
    sinopsis: "Un joven repasa los mejores y peores momentos de una relación fallida."
  },
  {
    titulo: "The Maze Runner",
    imagen: "imagenes/images (3).jpg",
    genero: "Ciencia Ficción",
    rating: 8.0,
    sinopsis: "Un grupo de jóvenes intenta escapar de un gigantesco laberinto mecánico."
  },
  {
    titulo: "Sherlock Holmes",
    imagen: "imagenes/images (8).jpg",
    genero: "Misterio",
    rating: 9.0,
    sinopsis: "El famoso detective y su compañero Watson investigan un oscuro complot."
  }
];

function crearCard(pelicula) {
  const card = document.createElement("div");
  card.classList.add("card");

  card.innerHTML = `
    <img src="${pelicula.imagen}" alt="${pelicula.titulo}">
    <div class="card-info">
      <span class="genero">${pelicula.genero}</span>
      <h2>${pelicula.titulo}</h2>
      <p>${pelicula.sinopsis}</p>
      <span class="rating">★ ${pelicula.rating}</span>
    </div>
  `;

  card.addEventListener("click", function () {
    alert(pelicula.titulo + " - Rating: " + pelicula.rating);
  });

  return card;
}

function renderGrilla(lista) {
  const grilla = document.querySelector("#grilla");
  const contador = document.querySelector("#contador");

  grilla.innerHTML = "";

  if (lista.length === 0) {
    grilla.innerHTML = `<p class="vacio">No se encontraron resultados.</p>`;
  }

  lista.forEach(function (pelicula) {
    const card = crearCard(pelicula);
    grilla.appendChild(card);
  });

  contador.textContent = lista.length + " peliculas encontrados";
}

function buscar(lista, termino) {
  return lista.filter(function (pelicula) {
    return pelicula.titulo.toLowerCase().includes(termino.toLowerCase());
  });
}

function filtrarPorGenero(lista, genero) {
  if (genero === "") {
    return lista;
  }

  return lista.filter(function (pelicula) {
    return pelicula.genero === genero;
  });
}

function buscarYFiltrar() {
  const termino = document.querySelector("#busqueda").value;
  const genero = document.querySelector("#genero").value;

  let resultado = buscar(pelicula, termino);
  resultado = filtrarPorGenero(resultado, genero);

  renderGrilla(resultado);
}

document.querySelector("#busqueda").addEventListener("input", buscarYFiltrar);
document.querySelector("#genero").addEventListener("change", buscarYFiltrar);

document.querySelector("#limpiar").addEventListener("click", function () {
  document.querySelector("#busqueda").value = "";
  document.querySelector("#genero").value = "";
  renderGrilla(pelicula);
});

renderGrilla(pelicula);