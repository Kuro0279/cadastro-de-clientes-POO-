export function excluir(id) {
    console.log("Id para excluir: ", id)
    fetch("https://crudcrud.com/api/023bc804c2854b1ea50577491d1cd629/contas/" + id, {
        method: "DELETE",
        headers: {
            'Content-Type': 'application/json'
        }
    });
}