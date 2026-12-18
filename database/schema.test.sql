CREATE DATABASE IF NOT EXISTS sistema_chamados_test
CHARACTER SET utf8mb4
COLLATE utf8mb4_0900_ai_ci;

USE sistema_chamados_test;

CREATE TABLE IF NOT EXISTS chamados (
    id INT NOT NULL AUTO_INCREMENT,
    titulo VARCHAR(150) NOT NULL,
    descricao TEXT NOT NULL,
    solicitante VARCHAR(100) NOT NULL,
    categoria ENUM(
        'Hardware',
        'Software',
        'Rede',
        'Acesso',
        'Outro'
    ) NOT NULL,
    prioridade ENUM(
        'Baixa',
        'Média',
        'Alta'
    ) NOT NULL,
    status ENUM(
        'Aberto',
        'Em andamento',
        'Finalizado'
    ) NOT NULL DEFAULT 'Aberto',
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,

    PRIMARY KEY (id),
    KEY idx_chamados_status (status),
    KEY idx_chamados_categoria (categoria),
    KEY idx_chamados_prioridade (prioridade),
    KEY idx_chamados_status_categoria_prioridade (status, categoria, prioridade)
) ENGINE=InnoDB
DEFAULT CHARSET=utf8mb4
COLLATE=utf8mb4_0900_ai_ci;
