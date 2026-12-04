const botoesCurtir = document.querySelectorAll(".btn-curtir");

botoesCurtir.forEach(function(botao) {
    let curtiu = false;

    botao.addEventListener("click", function() {
        let texto = botao.querySelector("span");
        
        if (curtiu === false) {
            texto.textContent++;
            curtiu = true;
        } else {
            texto.textContent--;
            curtiu = false;
        }
    });
});

const botaoTema = document.getElementById("btn-tema");
const corpoPagina = document.body;

botaoTema.addEventListener("click", function() {
    corpoPagina.classList.toggle("modo-escuro");

    if (corpoPagina.classList.contains("modo-escuro")) {
        botaoTema.textContent = "☀️ Modo Claro";
    } else {
        botaoTema.textContent = "🌙 Modo Escuro";
    }
});