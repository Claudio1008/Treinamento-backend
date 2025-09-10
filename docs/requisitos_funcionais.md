# Requisitos Funcionais

1. O sistema deve permitir o cadastro, update e delete de treinamentos, com nome, descrição e carga horária.
2. O sistema deve permitir o cadastro e gerenciamento de turmas vinculadas a um treinamento.
3. O sistema deve registrar a presença dos participantes em cada encontro da turma.
4. O sistema deve emitir alertas para:
   - Colaboradores com frequência baixa.
   - Treinamentos obrigatórios com validade vencida ou quase vencendo.
5. O sistema deve permitir diferentes níveis de acesso:
   - Administrador (RH): cadastro, gerenciamento e consulta completa.
   - Colaborador: consulta própria de treinamentos e frequência.



   -- Entidades principais:

- / Colaborador (id, nome, cargo, setor, data_admissao, tipo_colaborador)
- / Treinamento (id, nome, descricao, carga_horaria, obrigatorio, validade_meses)
- / Turma (id, id_treinamento, data_inicio, data_fim, local)
- / Participacao (id, id_colaborador, id_turma, presenca, data)
- / Usuario (id, id_colaborador, login, senha_hash, perfil)

  -- Relacionamentos:

Um treinamento pode ter várias turmas.

Um colaborador pode participar de várias turmas.

Uma turma tem vários colaboradores (via Participacao).

Um usuário está vinculado a um colaborador.
