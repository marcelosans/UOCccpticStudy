<div align="center">

# 📝 UOC Study · CCPTIC

**Practica para el examen de _Competencia comunicativa para profesionales de las TIC (UOC)**

Repite los cuestionarios de las PEC hasta que te salgan solos.

<br>

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![JSON](https://img.shields.io/badge/Backend-JSON-000000?style=for-the-badge&logo=json&logoColor=white)

![Estado](https://img.shields.io/badge/estado-en%20desarrollo-orange?style=flat-square)
![Preguntas](https://img.shields.io/badge/preguntas-68-blue?style=flat-square)
![PEC](https://img.shields.io/badge/PEC-1%20·%202%20·%203-green?style=flat-square)

</div>

---

## 📖 Índice

- [Sobre el proyecto](#-sobre-el-proyecto)
- [Cómo funciona](#-cómo-funciona)
- [Contenido](#-contenido)
- [Tipos de pregunta](#-tipos-de-pregunta)
- [Estructura de los datos](#-estructura-de-los-datos)
- [Estructura del proyecto](#-estructura-del-proyecto)
- [Puesta en marcha](#-puesta-en-marcha)
- [Hoja de ruta](#-hoja-de-ruta)
- [Aviso](#-aviso)

---

## 🎯 Sobre el proyecto

**UOC Study · CCPTIC** es una web app para preparar el examen de la asignatura *Competencia comunicativa para profesionales de las TIC* de la UOC.

Funciona como un **test de autoescuela**: haces los cuestionarios una y otra vez, ves al momento qué has fallado y por qué, y a base de repetir te quedas con la teoría. Las preguntas son las de los cuestionarios teóricos de las **PEC 1, 2 y 3**, ya corregidos, con el mismo formato que en Canvas (opciones y desplegables).

> [!TIP]
> Saca más partido combinando los tests con la lectura de los **módulos teóricos** de la asignatura. Cada PEC indica qué módulos cubre.

### ✨ Características

- 🚗 **Estilo autoescuela**: responde, corrige y repite hasta dominarlo.
- ✅ **Corrección inmediata** con la respuesta buena y su explicación.
- 🗂️ **Organizado por PEC y por temas**: estudia todo o solo lo que te cuesta.
- 📋 **Formato de Canvas**: preguntas tipo test y desplegables, como en las PEC.
- ⚡ **Sin backend (por ahora)**: todo el contenido vive en archivos JSON; basta con un hosting estático. En el futuro se implementará un backend completo.

---

## 🔁 Cómo funciona

```mermaid
flowchart LR
    A[📚 Elige PEC o tema] --> B[📝 Responde el test]
    B --> C{¿Correcta?}
    C -- Sí --> D[✅ Siguiente]
    C -- No --> E[💡 Mira la explicación]
    E --> F[📖 Repasa el módulo]
    F --> B
    D --> B
```

---

## 📚 Contenido

| PEC | Título | Preguntas | Temas principales | Módulos |
|:---:|---|:---:|---|---|
| **1** | *Dime cómo escribes y te diré quién eres* | 36 | Propiedades textuales, secuencias y géneros, acentuación, lenguaje no sexista, normativa, precisión léxica | Competencia comunicativa · Técnicas (I) Adecuación · Normativa |
| **2** | *Divide y vencerás. Los párrafos y las técnicas de síntesis* | 18 | Distribución en párrafos, conclusiones y resúmenes | Técnicas (II) Coherencia |
| **3** | *Texto bien unido, jamás será vencido* | 14 | Conectores, aposición, puntuación, cursiva y redonda, mayúsculas | Técnicas (III) Léxico y cohesión · Técnicas (IV) Puntuación |

---

## 🧩 Tipos de pregunta

| Tipo | Descripción | Ejemplo | Estado |
|---|---|---|:---:|
| `unica` | Test con una sola respuesta correcta | *¿Está acentuado correctamente?* | ✅ |
| `multiple` | Test con varias respuestas correctas | *Elige las opciones de lenguaje no sexista* | ✅ |
| `huecos` + desplegable | Completar huecos eligiendo entre opciones | *coma / punto*, *redonda / cursiva* | ✅ |
| `huecos` de texto | Completar huecos escribiendo la respuesta | *Sustituye «hacer» por un verbo más preciso* | 🔜 |
| `abierta` | Redacción libre comparada con una respuesta modelo | *Convierte la oración en una aposición* | 🔜 |

---

## 🗃️ Estructura de los datos

De momento, los JSON de `data/` hacen de backend:

> [!NOTE]
> Esta solución es temporal. Más adelante se implementará un **backend completo**, y los JSON servirán como datos iniciales.

```
data/
├── index.json   → listado de PEC, número de preguntas y temas
├── pec1.json
├── pec2.json
└── pec3.json
```

<details>
<summary><b>Ver ejemplo de pregunta</b></summary>

```json
{
  "id": "pec1-i2-06",
  "tipo": "unica",
  "tema": "Normativa: gerundio",
  "enunciado": "Decide si el uso de la palabra en negrita es correcto en la oración siguiente, y por qué.",
  "texto": "Bastará con responder afirmativamente cuando la aplicación pida el acceso la primera vez, **manteniendo** la aplicación automáticamente la misma configuración en consultas posteriores.",
  "opciones": [
    "Es correcto, porque la acción de mantener la configuración no es simultánea a la acción de responder afirmativamente.",
    "Es correcto, porque \"mantener\" puede significar \"conservar\", y la aplicación conserva los datos.",
    "Es incorrecto, porque la oración está desordenada y no se entiende.",
    "Es incorrecto, porque no es normativo utilizar la forma de gerundio cuando indica un acto posterior al señalado por el verbo principal, del cual depende."
  ],
  "correcta": 3,
  "explicacion": "Para que el gerundio esté bien usado, la acción que expresa debe ser anterior o simultánea a la del verbo principal…",
  "intento": 2,
  "fuente_explicacion": "corrector"
}
```

</details>

<details>
<summary><b>Ver referencia de campos</b></summary>

| Campo | Descripción |
|---|---|
| `id` | Identificador `pecN-iX-NN` (PEC, intento y número de pregunta) |
| `tipo` | `unica` · `multiple` · `huecos` · `abierta` |
| `tema` | Tema de la pregunta, para filtrar |
| `enunciado` | Instrucción de la pregunta |
| `contexto` | *(opcional)* Situación comunicativa, p. ej. «Correo electrónico profesional» |
| `texto` | *(opcional)* Texto de apoyo; `**negrita**` marca lo destacado |
| `opciones` / `correcta` / `correctas` | Opciones y respuesta(s) correcta(s) (índices desde 0) |
| `huecos` / `items` / `plantilla` | Huecos a completar, cada uno con `respuestas` válidas y `opciones` si es desplegable |
| `distingue_mayusculas` | *(opcional)* Si la corrección distingue mayúsculas |
| `respuesta_modelo` | Solución de referencia de las preguntas `abierta` |
| `explicacion` | Por qué esa es la respuesta correcta |
| `fuente_explicacion` | `corrector` (comentario oficial) o `propia` |

</details>

---

## 🏗️ Estructura del proyecto

```
UOCStudyCCPTIC/
├── data/            # Preguntas en JSON (backend)
├── public/          # Recursos estáticos
├── src/
│   ├── App.tsx
│   ├── main.tsx
│   └── ...
├── index.html
├── package.json
└── vite.config.ts
```

---

## 🚀 Puesta en marcha

**Requisitos:** [Node.js](https://nodejs.org/) y npm.

```bash
# Clonar el repositorio
git clone https://github.com/marcelosans/UOCccpticStudy.git
cd UOCccpticStudy

# Instalar dependencias
npm install

# Servidor de desarrollo
npm run dev
```

| Script | Qué hace |
|---|---|
| `npm run dev` | Arranca el servidor de desarrollo con recarga en caliente |
| `npm run build` | Comprueba tipos y genera la versión de producción en `dist/` |
| `npm run preview` | Sirve en local la versión de producción |
| `npm run lint` | Revisa el código con Oxlint |

---

## 🗺️ Hoja de ruta

- [x] Preguntas de las PEC 1, 2 y 3 extraídas a JSON
- [x] Proyecto base con React + TypeScript + Vite
- [ ] Preguntas tipo test (una y varias respuestas)
- [ ] Desplegables estilo Canvas
- [ ] Corrección inmediata con explicación
- [ ] Filtro por PEC y por tema
- [ ] Modo examen con preguntas aleatorias
- [ ] Progreso y repaso de falladas guardados en el navegador
- [ ] Huecos de texto libre
- [ ] Preguntas abiertas con respuesta modelo

### 🔮 Futuro

- [ ] **Backend completo** que sustituya a los JSON como fuente de datos

---

## ⚠️ Aviso

Proyecto personal de estudio, **sin relación oficial con la UOC**. Las preguntas provienen de los cuestionarios corregidos de las PEC; los módulos teóricos son material de la UOC y no se incluyen en el repositorio.

<div align="center">

<br>

Hecho con ☕ para aprobar CCPTIC

</div>
