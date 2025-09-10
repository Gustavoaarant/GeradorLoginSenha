function VerificarInformacoes() {
    const NomeDigitado = document.getElementById("NomeUsuario").value.toLowerCase().trim();
    const LoginGerado = document.getElementById("LoginGerado");
    const SenhaGerada = document.getElementById("SenhaGerada");
    let temEspaco = false;

    if (NomeDigitado.length < 15) {
        SenhaGerada.textContent = "Nome deve ter pelo menos 15 caracteres."
        LoginGerado.textContent = "Nome deve ter pelo menos 15 caracteres. "
        return;
    }
    for (let i = 0; i < NomeDigitado.length; i++) {
        if (!(NomeDigitado.charCodeAt(i) >= 97 && NomeDigitado.charCodeAt(i) <= 122 || NomeDigitado.charCodeAt(i) === 32)) {
            SenhaGerada.textContent = "Nome contém caracteres inválidos."
            LoginGerado.textContent = "Nome contém caracteres inválidos. "
            return;
        }
        if (NomeDigitado.charAt(i) === ' ') {
            temEspaco = true;
            if (NomeDigitado.charAt(i + 1) === ' ') {
                SenhaGerada.textContent = "Nome não pode conter mais de 2 espaços."
                LoginGerado.textContent = "Nome não pode conter mais de 2 espaços."
                return;
            }
        }
    }
    if (!temEspaco) {
        SenhaGerada.textContent = "Nome deve conter pelo menos um sobrenome."
        LoginGerado.textContent = "Nome deve conter pelo menos um sobrenome."
        return;
    } else {
        GerarInformacoes(NomeDigitado, SenhaGerada, LoginGerado);
    }
} function GerarInformacoes(nome, SenhaGerada, LoginGerado) {

    let primLetra;
    let digito;
    let codigo;
    let senha;
    let login = "";

    senha = nome.charAt(0);
    for (let a = 0; a < nome.length; a++) {
        
        if (nome.charCodeAt(a) === 32) {
            primLetra = nome.charAt(a + 1);
            senha = senha + primLetra;
        }
    }
    for (let b = 0; b < senha.length; b++) {
        codigo = senha.charCodeAt(b).toString();
        digito = codigo.charAt(0);
        login += digito;
    }

    SenhaGerada.textContent = "Senha: " + senha;
    LoginGerado.textContent = "Login: " + login;
}