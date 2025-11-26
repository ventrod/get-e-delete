export class Produto {
    cod_produto: string 
    nome_produto: string
    quantidade_produto: number
    valor_produto: number

    constructor(cod_produto: string, nome_produto: string, quantidade_produto: number, valor_produto: number){
        this.cod_produto = cod_produto;
        this.nome_produto = nome_produto;
        this.quantidade_produto = quantidade_produto;
        this.valor_produto = valor_produto
            
    }
}
