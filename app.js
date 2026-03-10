//import { Conta } from "./classes.js";
import { excluir } from "./utils.js";



const contas = document.getElementById("contasCadastradas");
const nome = document.getElementById("inputNome").value;
const email = document.getElementById("inputEmail").value;


fetch("https://crudcrud.com/api/023bc804c2854b1ea50577491d1cd629/contas")
    .then(resposta => resposta.json())
    .then((listaContas) => {
    listaContas.forEach(conta => {
        const item = document.createElement("li");
        console.log(conta)
        item.innerHTML = `<p>Nome: ${conta.nome}; E-mail: ${conta.email}; <button class="btn" data-id=${conta._id}>EXCLUIR</button></p>`;
        contas.appendChild(item);
        item.querySelector(".btn").addEventListener("click", (e) => {
        const id = e.target.getAttribute("data-id");
        excluir(id);
        item.remove(); // Remove da lista na tela, opcional
});
    })
})


document.getElementById("cadastrar").addEventListener("click", ()=>{
    const nome = document.getElementById("inputNome").value;
    const email = document.getElementById("inputEmail").value;
    fetch("https://crudcrud.com/api/023bc804c2854b1ea50577491d1cd629/contas", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({nome: nome, email: email})
    })
    .then(resposta => resposta.json())
    .then((listaContas) => {
            const item = document.createElement("li");
            item.innerHTML = `<p>Nome: ${nome}; E-mail: ${email}; <button class="btn" data-id=${conta._id}>EXCLUIR</button></p>`;
            contas.appendChild(item);
            item.querySelector(".btn").addEventListener("click", (e) => {
            const id = e.target.getAttribute("data-id");
            excluir(id);
            item.remove(); // Remove da lista na tela, opcional
        });
    })
    
})