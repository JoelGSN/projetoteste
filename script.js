const nomec = document.getElementById('nomecliente')
const emailc = document.getElementById('email')
const tel = document.getElementById('telefone')
const clientes = JSON.parse(localStorage.getItem("clientes")) || []
const dadoscl = document.getElementById("lista-cliente")

const nomep = document.getElementById('nomeproduto')
const pr = document.getElementById('preco')
const qtd = document.getElementById('quantidade')
const produtos = JSON.parse(localStorage.getItem("produtos")) || []
const dadospd = document.getElementById("lista-produto")


 function cadcliente() {
    if (nomec.value.trim() && email.value.trim() && telefone.value.trim()) {
        if (/^\d{11}$/.test(telefone.value)) {

            if(emailc.value.includes("@") && emailc.value.includes(".") ){

            

            let rpt = false
            for (let r of clientes) {
                if (r.nomecliente == nomec.value) {
                    rpt = true;
                    alert('cliente já cadastrado')
                    return
                }
            }
            if (!rpt) {
                 let rpttel = false
                for (let t of clientes) {
                    if (t.telefone == tel.value) {
                        rpttel = true;
                        alert('Telefone já cadastrado')
                        return
                    }
                }
                if (!rpttel) {
                     const cliente = {
                        nomecliente: nomec.value,
                        email: emailc.value,
                        telefone: tel.value
                    }
                    clientes.push(cliente)
                    localStorage.setItem("clientes", JSON.stringify(clientes))
                    alert(cliente.nomecliente + " Cadastro Efetuado com sucesso")
                    listarcl()
                 }
            }


        }else{
            alert('E-mail não é válido')
        }



        } else {
            alert('telefone só pode ter números e com 11 dígitos')
        }
    } else (
        alert("campos não podem ser vazios")
    )
}
function cadproduto() {
    if (nomep.value.trim() && pr.value.trim() && qtd.value.trim()) {
        if (preco.value > 0) {
            if (quantidade.value > 0) {
                let rpt = false
                for (let r of produtos) {
                    if (r.nomeproduto == nomep.value) {
                        rpt = true;
                        alert('produto já cadastrado')
                        return
                    }
                }
                if (!rpt) {
                     const produto = {
                        nomeproduto: nomep.value,
                        preco: pr.value,
                        quantidade: qtd.value
                    }
                    produtos.push(produto)
                    localStorage.setItem("produtos", JSON.stringify(produtos))
                    alert(produto.nomeproduto + " Cadastro Efetuado com sucesso")
                    listarpd()
                }
            } else {
                alert('preço tem que ser maior que 0')
            }
        } else {
            alert('Preco tem que ser maior que 0.')
        }
    } else {
        alert("campos não podem ser vazios")
    }
}
function listar() {
    if (nomec) {
        // console.log("tela cliente");
        listarcl()
    } else {
        // console.log("tela produto");
        listarpd()
    }
}
listar();
function listarcl() {
    dadoscl.innerHTML = '<== Cadastrados ==>'
    for (let cliente of clientes) {
        dadoscl.innerHTML += `<p>Nome: ${cliente.nomecliente} || CPF: ${cliente.email} || Telefone: ${cliente.telefone}</p>`
    }
}
function listarpd() {
    dadospd.innerHTML = '<== Cadastrados ==>'
    for (let produto of produtos) {
        dadospd.innerHTML += `<p>Produto: ${produto.nomeproduto} || Preco: ${produto.preco} || Quantidade: ${produto.quantidade}</p>`
    }
}  