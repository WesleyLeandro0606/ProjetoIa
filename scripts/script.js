// ======================================
// DATA MÍNIMA (HOJE)
// ======================================

const campoData = document.getElementById("data");

if (campoData) {
    const hoje = new Date().toISOString().split("T")[0];
    campoData.min = hoje;
}

// ======================================
// MÁSCARA TELEFONE
// ======================================

const telefone = document.getElementById("telefone");

if (telefone) {

    telefone.addEventListener("input", () => {

        let valor = telefone.value.replace(/\D/g, "");

        valor = valor.substring(0, 11);

        if (valor.length > 10) {
            valor = valor.replace(
                /^(\d{2})(\d{5})(\d{4}).*/,
                "($1) $2-$3"
            );
        } else {
            valor = valor.replace(
                /^(\d{2})(\d{4})(\d{0,4}).*/,
                "($1) $2-$3"
            );
        }

        telefone.value = valor;
    });

}

// ======================================
// SCROLL SUAVE
// ======================================

document.querySelectorAll('a[href^="#"]').forEach(link => {

    link.addEventListener("click", function (e) {

        const destino = document.querySelector(
            this.getAttribute("href")
        );

        if (destino) {

            e.preventDefault();

            destino.scrollIntoView({
                behavior: "smooth",
                block: "start"
            });

        }

    });

});

// ======================================
// ANIMAÇÃO AO ROLAR
// ======================================

const elementosReveal = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {
                entry.target.classList.add("active");
            }

        });

    },

    {
        threshold: 0.2
    }

);

elementosReveal.forEach(item => {
    observer.observe(item);
});

// ======================================
// SLIDER DE DEPOIMENTOS
// ======================================

const testimonials =
    document.querySelectorAll(".testimonial");

let testimonialAtual = 0;

function trocarDepoimento() {

    testimonials.forEach(item => {
        item.classList.remove("active");
    });

    testimonialAtual++;

    if (testimonialAtual >= testimonials.length) {
        testimonialAtual = 0;
    }

    testimonials[testimonialAtual]
        .classList.add("active");

}

if (testimonials.length > 0) {

    setInterval(
        trocarDepoimento,
        4000
    );

}

// ======================================
// VALIDAÇÃO FORMULÁRIO
// ======================================

const formulario =
    document.getElementById("bookingForm");

const toast =
    document.getElementById("toast");

if (formulario) {

    formulario.addEventListener(
        "submit",
        function (e) {

            e.preventDefault();

            const nome =
                document.getElementById("nome").value.trim();

            const telefoneValor =
                document.getElementById("telefone").value.trim();

            const pet =
                document.getElementById("pet").value.trim();

            const servico =
                document.getElementById("servico").value;

            const data =
                document.getElementById("data").value;

            if (
                nome === "" ||
                telefoneValor === "" ||
                pet === "" ||
                servico === "" ||
                data === ""
            ) {

                alert(
                    "Preencha todos os campos obrigatórios."
                );

                return;
            }

            const numerosTelefone =
                telefoneValor.replace(/\D/g, "");

            if (
                numerosTelefone.length < 10
            ) {

                alert(
                    "Digite um telefone válido."
                );

                return;
            }

            const hoje = new Date();
            hoje.setHours(0, 0, 0, 0);

            const dataSelecionada =
                new Date(data);

            if (
                dataSelecionada < hoje
            ) {

                alert(
                    "Selecione uma data válida."
                );

                return;
            }

            toast.classList.add("show");

            setTimeout(() => {

                toast.classList.remove("show");

            }, 4000);

            formulario.reset();

            if (campoData) {
                campoData.min =
                    new Date()
                        .toISOString()
                        .split("T")[0];
            }

        }

    );

}

// ======================================
// HEADER EFEITO SCROLL
// ======================================

const header =
    document.querySelector(".header");

window.addEventListener(
    "scroll",
    () => {

        if (window.scrollY > 80) {

            header.style.boxShadow =
                "0 10px 25px rgba(0,0,0,.25)";

        } else {

            header.style.boxShadow =
                "none";

        }

    }
);

// ======================================
// GALERIA EFEITO HOVER EXTRA
// ======================================

const imagensGaleria =
    document.querySelectorAll(".gallery-grid img");

imagensGaleria.forEach(img => {

    img.addEventListener("mouseenter", () => {

        img.style.filter =
            "brightness(1.1)";

    });

    img.addEventListener("mouseleave", () => {

        img.style.filter =
            "brightness(1)";

    });

});

// ======================================
// LOADING INICIAL
// ======================================

window.addEventListener(
    "load",
    () => {

        document.body.style.opacity = "1";

    }
);