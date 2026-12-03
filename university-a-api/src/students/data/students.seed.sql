
INSERT INTO students
(matricula, documento, nombres, apellidos, carrera, semestre, promedio, estado)
VALUES
('UA-2026-001', '7777761', 'Juan', 'Pérez', 'Ingeniería de Sistemas', 6, 78, 'ACTIVO'),
('UA-2026-002', '7777762', 'María', 'Rojas', 'Derecho', 4, 82, 'ACTIVO'),
('UA-2026-003', '7777763', 'Pedro', 'Vaca', 'Contaduría Pública', 8, 71, 'ACTIVO'),
('UA-2026-004', '7777764', 'Lucía', 'Méndez', 'Ingeniería de Sistemas', 10, 88, 'GRADUADO'),
('UA-2026-005', '7777765', 'Mariel', 'Condori', 'Ingeniería de Sistemas', 2, 66, 'GRADUADO')
ON CONFLICT (matricula) DO UPDATE SET
  documento = EXCLUDED.documento,
  nombres = EXCLUDED.nombres,
  apellidos = EXCLUDED.apellidos,
  carrera = EXCLUDED.carrera,
  semestre = EXCLUDED.semestre,
  promedio = EXCLUDED.promedio,
  estado = EXCLUDED.estado;
