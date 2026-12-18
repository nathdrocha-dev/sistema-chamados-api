const pool = require("../src/database");
describe("Banco de dados de testes", () => {
    test("Deve utilizar o banco de testes", async () => {
        const [linhas] = await pool.query(
            "SELECT DATABASE() AS banco"
        );

        expect(linhas[0].banco).toBe(
            "sistema_chamados_test"
        );
    });
    test("Deve encontrar a tabela chamados", async () => {
        const [linhas] = await pool.query(
            "SHOW TABLES LIKE 'chamados'"
        );
        expect(linhas).toHaveLength(1);
    });

    test("Deve conter timestamps e índices de filtros", async () => {
        const [colunas] = await pool.query(
            "SHOW COLUMNS FROM chamados"
        );
        const nomesColunas = colunas.map(coluna => coluna.Field);

        expect(nomesColunas).toEqual(
            expect.arrayContaining(["created_at", "updated_at"])
        );

        const [indices] = await pool.query(
            "SHOW INDEX FROM chamados"
        );
        const nomesIndices = indices.map(indice => indice.Key_name);

        expect(nomesIndices).toEqual(
            expect.arrayContaining([
                "idx_chamados_status",
                "idx_chamados_categoria",
                "idx_chamados_prioridade",
                "idx_chamados_status_categoria_prioridade"
            ])
        );
    });

});
