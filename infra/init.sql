CREATE TABLE colaborador (
  id_colaborador SERIAL PRIMARY KEY,
  nome_colaborador VARCHAR(100) NOT NULL,
  cargo VARCHAR(50) NOT NULL,
  setor VARCHAR(50) NOT NULL,
  tipo VARCHAR(20) NOT NULL
);

CREATE TABLE treinamento (
  id_treinamento SERIAL PRIMARY KEY,
  nome_treinamento VARCHAR(100) NOT NULL,
  descricao VARCHAR(300),
  carga_horaria INT NOT NULL,
  validade_meses INT DEFAULT 12
);

CREATE TABLE turma (
  id_turma SERIAL PRIMARY KEY,
  id_treinamento INT NOT NULL REFERENCES treinamento(id_treinamento),
  data_inicio DATE,
  data_fim DATE,
  local VARCHAR(100)
);

CREATE TABLE participacao (
  id_participacao SERIAL PRIMARY KEY,
  id_colaborador INT NOT NULL REFERENCES colaborador(id_colaborador),
  id_turma INT NOT NULL REFERENCES turma(id_turma),
  presenca BOOLEAN NOT NULL,
  data DATE NOT NULL,
  UNIQUE (id_colaborador, id_turma, data)
);

CREATE TABLE usuario (
  id_usuario SERIAL PRIMARY KEY,
  id_colaborador INT UNIQUE REFERENCES colaborador(id_colaborador),
  login VARCHAR(50) UNIQUE NOT NULL,
  senha VARCHAR(200) NOT NULL,
  perfil VARCHAR(20) NOT NULL CHECK (perfil IN ('administrador','colaborador'))
);

INSERT INTO colaborador (nome_colaborador, cargo, setor, tipo) VALUES
('Ana Silva',   'Analista de Segurança', 'Segurança do Trabalho', 'Efetivo'),
('Bruno Souza', 'Técnico de Qualidade',  'Qualidade',             'Efetivo'),
('Carla Mendes','Engenheira de Produção','Produção',              'Efetivo');

INSERT INTO treinamento (nome_treinamento, descricao, carga_horaria, validade_meses) VALUES
('NR-12 Segurança de Máquinas', 'Segurança no uso de máquinas.', 8, 12),
('NR-35 Trabalho em Altura',    'Procedimentos e EPIs.',         6, 12),
('Tecnologia XYZ',              'Uso da nova tecnologia XYZ.',   4, 24);

INSERT INTO turma (id_treinamento, data_inicio, data_fim, local) VALUES
(1, '2025-09-01', '2025-09-01', 'Sala 1'),
(2, '2025-09-05', '2025-09-05', 'Sala 2'),
(3, '2025-09-10', '2025-09-10', 'Laboratório');

INSERT INTO participacao (id_colaborador, id_turma, presenca, data) VALUES
(1, 1, TRUE,  '2025-09-01'),
(2, 1, FALSE, '2025-09-01'),
(3, 1, TRUE,  '2025-09-01');

INSERT INTO usuario (id_colaborador, login, senha, perfil) VALUES
(1, 'ana.silva',   'hash_da_senha', 'administrador'),
(2, 'bruno.souza', 'hash_da_senha', 'colaborador'),
(3, 'carla.mendes','hash_da_senha', 'colaborador');
