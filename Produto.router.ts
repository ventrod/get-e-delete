import { Router } from "express";
import { InserirProduto, AtualizarProduto, ListarProduto, ExcluirProduto } from "../Controller/Produto.controller";


const router = Router();

router.post("/InserirProduto", InserirProduto);

router.put("/AtualizarProduto", AtualizarProduto);

router.get("/ListarProduto", ListarProduto);

router.delete("/ExcluirProduto", ExcluirProduto);

export default router;