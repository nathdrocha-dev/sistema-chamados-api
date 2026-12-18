const {validarFiltrosChamados} = require("../validators/chamados.validator");
const {criarChamadoService, atualizarChamadoService, deletarChamadoService, buscarTodosChamados, buscarChamadoPorIdService} = require("../services/chamados.service")
async function listarChamados(req, res, next) {
    try {
        const filtros = validarFiltrosChamados(req.query);
        const { chamados, totalChamados } = await buscarTodosChamados(filtros);
        const {pagina: paginaNum, limite: limiteNum} = filtros;
        const totalPaginas = Math.ceil(totalChamados / limiteNum);
        if (paginaNum > totalPaginas && totalChamados > 0) {
            return res.status(400).json({mensagem: "Página inválida"});
        }
        res.setHeader("X-Total-Chamados", String(totalChamados));
        res.setHeader("X-Total-Paginas", String(totalPaginas));
        res.setHeader("X-Pagina-Atual", String(paginaNum));
        res.setHeader("X-Chamados-Por-Pagina", String(limiteNum));
        return res.status(200).json({totalChamados, totalPaginas, pagina: paginaNum, limite: limiteNum, chamados});
    } catch (erro) {
        return next(erro);
    }
}

async function buscarChamadoPorId(req, res, next){
    try{
        const id = Number(req.params.id);
        if(!Number.isSafeInteger(id) || id <= 0){
            return res.status(400).json({mensagem: "ID inválido"});
        }
        const chamado = await buscarChamadoPorIdService(id);
        if(!chamado){
            return res.status(404).json({mensagem: "Chamado não encontrado"});
        }
        res.json(chamado);
    } catch(erro){
        return next(erro);
    }
};
async function criarChamado(req, res, next){
    try{
        const chamado = await criarChamadoService(req.body);
        res.status(201).json({mensagem: "Chamado criado com sucesso", chamado});
    } catch(erro){
        return next(erro);
    }
};
async function atualizarChamado(req, res, next){
    try{
        const id = Number(req.params.id);
        if(!Number.isSafeInteger(id) || id <= 0){
            return res.status(400).json({mensagem: "ID inválido"});
        }
        const chamado = await atualizarChamadoService(id, req.body);
        res.status(200).json({ mensagem: "Chamado atualizado com sucesso", chamado});
    } catch (erro) {
        return next(erro);
    }
};
async function deletarChamado(req, res, next){
    try{
            const id = Number(req.params.id);
            if(!Number.isSafeInteger(id) || id <= 0){
                return res.status(400).json({mensagem: "ID inválido"});
            }
            const chamado = await deletarChamadoService(id);
            res.status(200).json({ mensagem: `Chamado ${chamado.id} deletado com sucesso`, chamado});
    } catch (erro){
        return next(erro);
    }
}
module.exports = {listarChamados, buscarChamadoPorId, criarChamado, atualizarChamado, deletarChamado};