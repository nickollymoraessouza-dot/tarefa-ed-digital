// Lógica dos botões de curtir
const botoesCurtir = document.querySelectorAll(".curtir");

botoesCurtir.forEach((botaoCurtir) => {
    let curtiu = false;

    botaoCurtir.addEventListener("click", () => {
        const contador = botaoCurtir.querySelector("span");
        if (!contador) return; // Evita erro caso não exista um <span> dentro do botão

        let valorAtual = Number(contador.textContent) || 0;

        if (!curtiu) {
            valorAtual++;
            curtiu = true;
            botaoCurtir.classList.add("curtido");
            botaoCurtir.setAttribute("aria-pressed", "true");
        } else {
            valorAtual--;
            curtiu = false;
            botaoCurtir.classList.remove("curtido");
            botaoCurtir.setAttribute("aria-pressed", "false");
        }

        contador.textContent = valorAtual;
    });
});

// Lógica do botão de alternar tema (claro/escuro)
const btnTema = document.querySelector(".btn-tema");

if (btnTema) {
    btnTema.addEventListener("click", () => {
        document.body.classList.toggle("tema-escuro");
    });
}