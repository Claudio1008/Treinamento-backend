import { DatabaseModel } from "./DataBaseModel";

const database = new DatabaseModel().pool;

export class Colaborador{
    private idColaborador: number = 0;
    private nomeColaborador: string;
    private cargo: string;
    private setor: string;
    private tipo: string;

    constructor(
        nomeColaborador: string,
        cargo: string,
        setor: string,
        tipo: string,
    ) {
        this.nomeColaborador = nomeColaborador;
        this.cargo = cargo;
        this.setor = setor;
        this.tipo = tipo;
    }

    public getIdColaborador(): number {
        return this.idColaborador;
    }

    public setIdColaborador(idColaborador: number): void {
        this.idColaborador = idColaborador;
    }

    public getNomeColaborador(): string {
        return this.nomeColaborador
    }
    public setNomeColaborador(nomeColaborador: string): void{
        this.nomeColaborador = nomeColaborador;
    }

    public getCargo(): string {
        return this.cargo
    }
    public setCargo(cargo: string): void{
        this.cargo = cargo;
    }

    public getSetor(): string {
        return this.setor
    }
    public setSetor(setor: string): void{
        this.setor = setor;
    }

    public getTipo(): string {
        return this.tipo
    }
    public setTipo(tipo: string): void{
        this.tipo = tipo;
    }

    static async listagemColaborador(): Promise<Array<Colaborador> | null> {
        const listagemColaboradores: Array<Colaborador> = [];
        try {
            const querySelectColaboradores = `SELECT * FROM Colaborador;`;
            const respostaBD = await database.query(querySelectColaboradores);
            respostaBD.rows.forEach((linha) => {
                const novoColaborador = new Colaborador(
                    linha.nome_colaborador,
                    linha.cargo,
                    linha.setor,
                    linha.tipo
                );
                novoColaborador.setIdColaborador(linha.id_colaborador);
                listagemColaboradores.push(novoColaborador);
            });
            return listagemColaboradores;
        } catch (error) {
            console.log('erro ao buscar lista de alunos');
            return null;
        }
    }

    static async cadastroColaborador(colaborador: Colaborador): Promise<boolean> {
        try {
            const queryInsertColaborador = `INSERT INTO Colaborador (nome_colaborador, cargo, setor, tipo) VALUES
                                            ('${colaborador.getNomeColaborador()}',
                                            '${colaborador.getCargo()}',
                                            '${colaborador.getSetor()}',
                                            '${colaborador.getTipo()}')
                                            RETURNING id_colaborador;`;

            const respostaBD = await database.query(queryInsertColaborador);
            if (respostaBD.rowCount != 0) {
                console.log(`Colaborador cadastrado com sucesso! ID do Colaborador: ${respostaBD.rows[0].id_colaborador}`);
                return true;
            }
            return false;
        } catch (error) {
            console.log('Erro ao cadastrar o colaborador. Verifique os logs para mais detalhes');
            console.log(error);
            return false;
        }
    }

    static async removerColaborador(id_colaborador: number): Promise<boolean> {
        let queryResult = false;
        try {
            const queryDeleteParticipacaoColaborador = `
            DELETE FROM participacao 
            WHERE id_colaborador=${id_colaborador}; `;

            await database.query(queryDeleteParticipacaoColaborador);
            const queryDeleteColaborador = `
            DELETE FROM colaborador 
            WHERE id_colaborador=${id_colaborador};`;

            await database.query(queryDeleteColaborador)
                .then((result) => {
                    if (result.rowCount != 0) {
                        queryResult = true;
                    }
                });
            return queryResult;
        } catch (error) {
            console.log(`Erro na consulta: ${error}`);
            return queryResult;
        }
    }

    static async atualizarColaborador(colaborador: Colaborador): Promise<boolean> {
        let queryResult = false;
        try {
            const queryAtualizarColaborador = `UPDATE Colaborador
                                            SET nome_colaborador ='${colaborador.getNomeColaborador()}', 
                                            cargo = '${colaborador.getCargo()}',
                                            setor = '${colaborador.getSetor()}', 
                                            tipo = '${colaborador.getTipo()}'
                                            WHERE id_colaborador = ${colaborador.getIdColaborador()};`;
            await database.query(queryAtualizarColaborador)
                .then((result) => {
                    if (result.rowCount != 0) {
                        queryResult = true;
                    }
                });
            return queryResult;
        } catch (error) {
            console.log(`Erro na consulta: ${error}`);
            return queryResult;
        }
    }
}
