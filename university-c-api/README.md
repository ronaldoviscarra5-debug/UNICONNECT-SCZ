# Universidad C - UniConnect SCZ

API academica independiente desarrollada en Python para el proyecto UniConnect SCZ.

## Tecnologias utilizadas

- Python 3.13
- FastAPI
- Uvicorn
- SQLAlchemy
- SQLite
- Pydantic

## Arquitectura

La aplicacion utiliza una arquitectura por capas:

- Controllers: exposicion de endpoints HTTP.
- Services: logica de negocio y validaciones.
- Repositories: abstraccion del acceso a datos.
- Models: entidades persistentes mediante SQLAlchemy.
- Schemas: validacion de datos mediante Pydantic.

Se implementa el patron Repository para desacoplar la logica de negocio de la persistencia.

## Instalacion

Desde la carpeta university-c-api, ejecutar en PowerShell:

```powershell
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
```

## Inicializacion de la base de datos

```powershell
.\.venv\Scripts\python.exe -m app.seed
```

Este comando crea la base de datos SQLite y registra cinco estudiantes iniciales sin duplicar matriculas existentes.

## Ejecucion del servidor

```powershell
.\.venv\Scripts\python.exe -m uvicorn app.main:app --host 127.0.0.1 --port 3003 --reload
```

## Direcciones disponibles

- API: http://127.0.0.1:3003
- Swagger: http://127.0.0.1:3003/docs
- ReDoc: http://127.0.0.1:3003/redoc

## Endpoints

| Metodo | Ruta | Descripcion |
|--------|------|-------------|
| GET | / | Estado del servicio |
| GET | /students | Listar estudiantes |
| GET | /students/{id} | Buscar por ID |
| GET | /students/registration/{code} | Buscar por matricula |
| POST | /students | Registrar estudiante |

## Nomenclatura academica

| Campo | Descripcion |
|-------|-------------|
| id | Identificador interno |
| registration_code | Matricula |
| national_id | Documento de identidad |
| full_name | Nombre completo |
| degree | Carrera universitaria |
| year_of_study | Anio academico de 1 a 5 |
| grade | Promedio de 0 a 10 |
| condition | Estado academico |

## Estados academicos

- ENROLLED: estudiante activo.
- COMPLETED: estudiante graduado.
- WITHDRAWN: estudiante retirado.

## Integracion con UniConnect

El centralizador NestJS utiliza UniversityCAdapter para transformar los datos al contrato AcademicRecord.

- universityId: C
- semester: null
- AcademicYear: year_of_study
- average: grade multiplicado por 10

Los estados se transforman de la siguiente manera:

| Universidad C | UniConnect |
|---------------|------------|
| ENROLLED | ACTIVE |
| COMPLETED | GRADUATED |
| WITHDRAWN | INACTIVE |

Endpoint individual del centralizador:

http://127.0.0.1:3000/api/universities/c/students

Endpoint consolidado:

http://127.0.0.1:3000/api/universities/students

## Validaciones

- Matricula unica.
- Campos obligatorios.
- Promedio entre 0 y 10.
- Anio academico entre 1 y 5.
- Estados academicos permitidos.
- Respuestas HTTP 404, 409 y 422.

## Persistencia

La base de datos se genera localmente en data/university_c.db.

El entorno virtual, los archivos temporales y la base de datos local se excluyen del repositorio mediante .gitignore.

Proyecto academico UniConnect SCZ.
