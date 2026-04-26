

const catalogo = [
    {
        id: 1,
        titulo: "Devorador de Estrelas",
        tipo: "filme",
        ano: 2024,
        generos: ["ficção", "ação"],
        nota: 8.2,
        assistido: true
    },
    {
        id: 2,
        titulo: "A Freira",
        tipo: "filme",
        ano: 2018,
        generos: ["terror"],
        nota: 6.5,
        assistido: true
    },
    {
        id: 3,
        titulo: "Matrix",
        tipo: "filme",
        ano: 1999,
        generos: ["ação"],
        nota: 9,
        assistido: false
    },
    {
        id: 4,
        titulo: "Dark",
        tipo: "serie",
        ano: 2017,
        generos: ["drama", "ficção"],
        nota: 8.7,
        assistido: false
    },
    {
        id: 5,
        titulo: "Interestelar",
        tipo: "filme",
        ano: 2014,
        generos: ["ficção"],
        nota: 9.1,
        assistido: true
    },
    {
        id: 6,
        titulo: "The Witcher",
        tipo: "serie",
        ano: 2019,
        generos: ["fantasia"],
        nota: 8,
        assistido: false
    }
];



console.log(catalogo);


console.log("primeiro titulo:", catalogo[0].titulo);
console.log("ultimo ano:", catalogo[catalogo.length - 1].ano);


if (catalogo[2].generos[1]) {
    console.log("seg genero:", catalogo[2].generos[1]);
} else {
    console.log("so tem 1 genero msm");
}



catalogo.forEach(item => {
    console.log("- [" + item.tipo + "] " + item.titulo + " (" + item.ano + ")");
});



const titulos = catalogo.map(x => x.titulo.toUpperCase());
console.log(titulos);



const naoAssistidos = catalogo.filter(x => x.assistido === false);
console.log("qnt nao assisti:", naoAssistidos.length);



const topItem = catalogo.find(x => x.nota >= 9);

if (topItem) {
    console.log("achei um bom:", topItem.titulo, topItem.nota);
} else {
    console.log("n achei nenhum 9+");
}



const media = catalogo.reduce((soma, x) => soma + x.nota, 0) / catalogo.length;


const assistidos = catalogo.filter(x => x.assistido);

const mediaAssistidos = assistidos.reduce((soma, x) => soma + x.nota, 0) / assistidos.length;

console.log("media geral:", media.toFixed(2));
console.log("media assistidos:", mediaAssistidos.toFixed(2));



const temAntigo = catalogo.some(x => x.ano < 2000);
const todosTemGenero = catalogo.every(x => x.generos.length > 0);

console.log("tem antigo?", temAntigo);
console.log("todos tem genero?", todosTemGenero);



const output = document.getElementById("output");


const ranking = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

output.innerHTML = `
<p>Total: ${catalogo.length}</p>
<p>Filmes: ${catalogo.filter(i => i.tipo === "filme").length}</p>
<p>Series: ${catalogo.filter(i => i.tipo === "serie").length}</p>
<p>Nao assistidos: ${naoAssistidos.length}</p>
<p>Media geral: ${media.toFixed(2)}</p>

<h3>Top 3:</h3>
<ul>
${ranking.map(i => "<li>" + i.titulo + " - " + i.nota + "</li>").join("")}
</ul>
`;