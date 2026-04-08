async function buscarFilme() {
  const nome = document.getElementById("busca").value.trim();
  const apiKey = "c24c8587";

  if (nome === "") {
    document.getElementById("resultado").innerHTML = "<p>Digite um nome de filme!</p>";
    return;
  }

  const url = `https://www.omdbapi.com/?s=${encodeURIComponent(nome)}&apikey=${apiKey}`;

  try {
    const resposta = await fetch(url);
    const dados = await resposta.json();

    if (dados.Response === "False") {
      document.getElementById("resultado").innerHTML = "<p>Nenhum filme encontrado!</p>";
      return;
    }

    let html = "";

    // Loop pelos filmes encontrados
    for (let filme of dados.Search) {
      html += `
        <div class="filme">
          <h3>${filme.Title}</h3>
          <img src="${filme.Poster}" alt="Poster do filme">
          <p><strong>Ano:</strong> ${filme.Year}</p>
        </div>
      `;
    }

    document.getElementById("resultado").innerHTML = html;

  } catch (erro) {
    document.getElementById("resultado").innerHTML = "<p>Erro ao buscar filmes!</p>";
    console.error(erro);
  }
}