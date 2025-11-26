import { Request, Response } from "express";
import { Produto } from "../Entidade/Produto";
import { ProdutoRepository } from "../Repositories/ProdutoRepository";

const repos = new ProdutoRepository();

export async function InserirProduto (req: Request, resp: Response) {
    try {
        const {cod_produto, nome_produto, quantidade_produto, valor_produto} = req.body;
        const produto = new Produto(cod_produto, nome_produto, quantidade_produto, valor_produto);
        await ProdutoRepository.Inserirbd(produto);
        return resp.send ("CADASTRADO COM SUCESSO")}
    catch(error:unknown){
        console.log(error)
    }
    }

export async function AtualizarProduto(req: Request, resp: Response) {
    try {
        const { quantidade_produto, valor_produto } = req.body;
        const cod_produto = req.params.cod_produto;
        const repos = new ProdutoRepository();

        await repos.Atualizarbd(quantidade_produto, valor_produto, cod_produto);
        return resp.send("ATUALIZADO COM SUCESSO");

    } catch (error) {
        console.log(error);
        return resp.status(500).send(error);
    }
}
export async function ListarProduto(req: Request, resp: Response) {
    try {
        const produtoRepository = new ProdutoRepository();
        const produtos = await produtoRepository.Listarbd();
        return resp.send(produtos);

    } catch (error) {
        return resp.send(error);
    }
}

export async function ExcluirProduto(req: Request, resp: Response) {
try { 
    const { cod_produto, nome_produto, quantidade_produto, valor_produto } = req.body;
    const produto = new Produto(cod_produto, nome_produto, quantidade_produto, valor_produto);
    await repos.(produto);
    
    return resp.send ("CADASTRADO COM SUCESSO");
} catch (error:unknown) {
    return resp.send(error);
}
}    