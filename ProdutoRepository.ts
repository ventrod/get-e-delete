import { bd } from "../Config/database"

import { Produto } from "../Entidade/Produto" 

export class ProdutoRepository {
async Inserirbd (produto: Produto){
    try {
        await bd.execute (
            "insert into Produto (cod_produto, nome_produto, quantidade_produto, valor_produto) values (?, ?, ?, ?)",
            [produto.cod_produto, produto.nome_produto, produto.quantidade_produto, produto.valor_produto]
        )
    }
    catch(error:unknown){
        console.log(error)
    }
    }

async  Atualizarbd(quantidade_produto: number, valor_produto: number, cod_produto: string) {
    try {
        await bd.execute (
            "Update Produto set quantidade_produto = ?, valor_produto = ? where cod_produto = ?",
            [quantidade_produto, valor_produto, cod_produto]) 
    }  
    catch (error:unknown) {
        console.log(error);
      }
    }       
async Listarbd() {
    try {
        const [rows] = await bd.query("select * from Produto");
        return rows;
    } catch(error) {
        console.log(error);
    }
}
}
