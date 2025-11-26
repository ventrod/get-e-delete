create database Metadados1;
use Metadados1;
show tables;
select * from Produto;

create table Produto (
cod_produto Int Not Null Primary Key auto_increment,
nome_produto varchar(20),
quantidade_produto Int (6),
valor_produto decimal(10,2)
);

Insert into Produto ( nome_produto, quantidade_produto, valor_produto ) Values
('Banana prata', 200, 1.20),
('Melancia', 500, 1.50),
('Uva rosada', 10, 9.00),
('Maçã argentina', 60, 1.50),
('Pera', 100, 0.30),
('Tomate', 80, 3.30),
('Batata lavada', 150, 0.50),
('Batata baroa', 100, 0.45),
('Maçã gala', 85, 0.90);

SET SQL_SAFE_UPDATES = 0;
select * from Produto;
delete from Produto;
delete from Metadados;
drop table Metadados.produto;