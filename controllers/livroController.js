const livroController = {
    listarLivros: () => {
        const livros = livroService.listar();
        const lista = document.getElementById("listaLivros");

        lista.innerHTML = "";

        livros.forEach(livro => {
            const item = document.createElement("li");

            item.textContent = `${livro.titulo} - ${livro.autor}`;
            lista.appendChild(item);
        });
    },
    
    adicionarLivro: () => {
        const titulo = prompt("Titulo do livro:");
        const autor = prompt("Autor:");

        livroService.adicionar({titulo, autor});
    },

    removerLivro: () => {
        const titulo = prompt("Digite o título do livro que deseja remover:");

        livroService.remover(titulo);
        livroController.listarLivros();
    }
}