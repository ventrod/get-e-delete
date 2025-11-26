import express from "express";
import router from "./Router/Produto.router";

const app = express();
app.use(express.json());

const port = 3000;
app.listen(port, () => {
        console.log(`O servidor está rodando em http://localhost:${port}`);
});

app.use(express.json());

app.use("/", router);

export default app;
