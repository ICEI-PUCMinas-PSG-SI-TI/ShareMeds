const formularioCadastro = document.getElementById("cadastroForm");

if (formularioCadastro) {
    formularioCadastro.addEventListener("submit", async function (event) {
        event.preventDefault();

        const nome = document.getElementById("nome").value.trim();
        const crm = document.getElementById("crm").value.trim();
        const hospital = document.getElementById("hospital").value;
        const email = document.getElementById("email").value.trim().toLowerCase();
        const senha = document.getElementById("senha").value;

        try {

            // verifica se o e-mail já existe
            const resposta = await fetch(
                `http://localhost:3000/usuarios?email=${encodeURIComponent(email)}`
            );

            const usuarios = await resposta.json();

            if (usuarios.length > 0) {
                alert("Este e-mail já está cadastrado!");
                return;
            }

            if (senha.length < 6) {
                alert("A senha precisa ter pelo menos 6 caracteres.");
                return;
            }

            const novoUsuario = {
                nome,
                crm,
                hospital,
                email,
                senha
            };

            await fetch("http://localhost:3000/usuarios", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(novoUsuario)
            });

            alert("Cadastro realizado com sucesso!");

            window.location.href = "login.html";

        } catch (erro) {
            console.error(erro);
            alert("Erro ao cadastrar usuário.");
        }
    });
}
const formularioLogin = document.getElementById("loginForm");

if (formularioLogin) {
    formularioLogin.addEventListener("submit", async (event) => {
        event.preventDefault();

        const email = document
            .getElementById("email")
            .value.trim()
            .toLowerCase();

        const senha = document
            .getElementById("senha")
            .value;

        try {

            const resposta = await fetch(
                `http://localhost:3000/usuarios?email=${encodeURIComponent(email)}`
            );

            const usuarios = await resposta.json();

            if (usuarios.length === 0) {
                alert("Usuário não encontrado.");
                return;
            }

            const usuario = usuarios[0];

            if (usuario.senha !== senha) {
                alert("Senha incorreta.");
                return;
            }

            // Salva o usuário logado
            sessionStorage.setItem(
                "usuarioLogado",
                JSON.stringify(usuario)
            );

            alert(
                `Login realizado com sucesso! Bem-vindo(a), ${usuario.nome}.`
            );

            window.location.href = "menu.html";

        } catch (erro) {
            console.error("Erro ao realizar login:", erro);
            alert("Erro ao conectar ao servidor.");
        }
    });
}