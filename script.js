function openModal() {
    document.getElementById("modal").style.display = "flex";
    mostrarDados();
}
function closeModal() {
    document.getElementById("modal").style.display = "none";
}

document.addEventListener("input", function (e) {
    if (e.target.id === "telefone") {
        let v = e.target.value.replace(/\D/g, "");
        v = v.replace(/^(\d{2})(\d)/, "($1) $2");
        v = v.replace(/(\d{5})(\d)/, "$1-$2");
        e.target.value = v;
    }

    if (e.target.id === "cpf") {
        let v = e.target.value.replace(/\D/g, "");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d{2})$/, "$1-$2");
        e.target.value = v;
    }

    if (e.target.id === "rg") {
        let v = e.target.value.replace(/\D/g, "");
        v = v.replace(/(\d{2})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1.$2");
        v = v.replace(/(\d{3})(\d)/, "$1-$2");
        e.target.value = v;
    }
});

function salvarDados() {
    const dados = {
        nome: document.getElementById("nome").value,
        endereco: document.getElementById("endereco").value,
        telefone: document.getElementById("telefone").value,
        cpf: document.getElementById("cpf").value,
        idade: document.getElementById("idade").value,
        rg: document.getElementById("rg").value,
    };

    localStorage.setItem("formDados", JSON.stringify(dados));

    window.location.href = "pagina2.html";
}

function mostrarDados() {
    const dados = JSON.parse(localStorage.getItem("formDados") || "{}");

    const out = document.getElementById("resultado");

    if (!out) return;

    out.innerHTML = `
        <div><b>Nome:</b><br>${dados.nome || ""}</div>
        <div><b>Endereço:</b><br>${dados.endereco || ""}</div>
        <div><b>Telefone:</b><br>${dados.telefone || ""}</div>
        <div><b>CPF:</b><br>${dados.cpf || ""}</div>
        <div><b>Idade:</b><br>${dados.idade || ""}</div>
        <div><b>RG:</b><br>${dados.rg || ""}</div>
    `;
}

document.getElementById("themeSwitch").addEventListener("click", () => {
    document.body.classList.toggle("dark");
    document.getElementById("switchBtn").classList.toggle("active");
});

function voltar() {
    window.location.href = "index.html";
}
