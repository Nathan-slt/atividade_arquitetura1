const livroService = {
    listar: () => {
        return livroRepository.listar();
    },

    adicionar: (livro) => {
        if (!livro.titulo) {
            alert("Titulo é obrigatório!");
            return;
        } else if (!livro.autor) {
            alert("Autor é obrigatório!");
            return;
        }
        return livroRepository.salvar(livro);
    },

    remover: (titulo) => {
        if (!titulo) {
            alert("Título é obrigatório para remover!");
            return;
        }
        livroRepository.remover(titulo);
    }
};