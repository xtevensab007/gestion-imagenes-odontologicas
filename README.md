# Sistema de Gestión de Imágenes Odontológicas

Aplicación web desarrollada para el **Hospital Alma Mater**, orientada a la gestión centralizada de pacientes, atenciones odontológicas, diagnósticos e imágenes diagnósticas.

El sistema busca facilitar el acceso a la información clínica, mejorar la organización de los registros odontológicos y permitir que el personal autorizado consulte y gestione la información desde una plataforma centralizada.

## Tabla de contenido

- [Descripción del proyecto](#descripción-del-proyecto)
- [Objetivos](#objetivos)
- [Tecnologías utilizadas](#tecnologías-utilizadas)
- [Arquitectura general](#arquitectura-general)
- [Estructura del proyecto](#estructura-del-proyecto)
- [Módulos principales](#módulos-principales)
- [Roles y permisos](#roles-y-permisos)
- [Requisitos previos](#requisitos-previos)
- [Instalación y ejecución](#instalación-y-ejecución)
- [Variables de entorno](#variables-de-entorno)
- [Conexión con el backend](#conexión-con-el-backend)
- [Autenticación](#autenticación)
- [Despliegue](#despliegue)
- [Consideraciones de seguridad](#consideraciones-de-seguridad)

## Descripción del proyecto

El Sistema de Gestión de Imágenes Odontológicas es una aplicación web que permite centralizar y organizar información relacionada con pacientes, atenciones clínicas, diagnósticos hospitalarios, diagnósticos bucales e imágenes odontológicas.

La solución está diseñada para reducir la dispersión de información entre diferentes fuentes de consulta y facilitar el seguimiento de los registros clínicos.

## Objetivos

- Centralizar la información de los pacientes.
- Gestionar las atenciones odontológicas.
- Registrar y consultar diagnósticos hospitalarios y bucales.
- Facilitar la carga, consulta y organización de imágenes diagnósticas.
- Gestionar profesionales y aseguradoras.
- Generar reportes relacionados con la información registrada.
- Controlar el acceso mediante autenticación y roles de usuario.

## Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| React | Construcción de interfaces |
| TypeScript | Tipado estático |
| Vite | Herramienta de desarrollo y compilación |
| Supabase Auth | Autenticación y gestión de sesiones |
| FastAPI | Backend y servicios REST |
| Supabase | Servicios de autenticación |
| CSS | Estilos de la interfaz |
| Vercel | Despliegue del frontend |
| Render | Despliegue del backend |

## Arquitectura general

El proyecto utiliza una arquitectura cliente-servidor.

**Frontend**
- Desarrollado con React, TypeScript y Vite.
- Gestiona las interfaces, formularios, navegación y validaciones.
- Consume los servicios REST del backend.
- Utiliza Supabase para la autenticación.

**Backend**
- Desarrollado con FastAPI.
- Expone endpoints REST para la gestión de la información.
- Realiza las operaciones de consulta, creación, actualización e inactivación de registros.
- Gestiona las reglas de negocio y la comunicación con la base de datos.

**Autenticación**
- Gestionada mediante Supabase Auth.
- Permite iniciar sesión y recuperar contraseñas.
- Utiliza sesiones y tokens para autenticar las solicitudes al backend.

## Estructura del proyecto

La siguiente estructura representa la organización funcional del frontend:

```text
gestion-imagenes-odontologicas/
│
├── public/
│   └── Recursos estáticos
│
├── src/
│   │
│   ├── components/
│   │   ├── Sidebar.tsx
│   │   ├── UbicacionPacienteFields.tsx
│   │   └── Componentes reutilizables
│   │
│   ├── pages/
│   │   ├── Login.tsx
│   │   ├── Dashboard.tsx
│   │   ├── Patients.tsx
│   │   ├── PatientDetail.tsx
│   │   ├── Attentions.tsx
│   │   ├── AttentionDetail.tsx
│   │   ├── Images.tsx
│   │   ├── Diagnostics.tsx
│   │   ├── ImportData.tsx
│   │   ├── Reports.tsx
│   │   ├── ReportGenerated.tsx
│   │   └── Settings.tsx
│   │
│   ├── services/
│   │   ├── api.ts
│   │   ├── supabase.ts
│   │   ├── pacientesService.ts
│   │   ├── atencionesService.ts
│   │   ├── aseguradorasService.ts
│   │   ├── profesionalesService.ts
│   │   ├── ubicacionService.ts
│   │   └── Otros servicios
│   │
│   ├── App.tsx
│   └── main.tsx
│
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

**Descripción de las carpetas:**

- `components/`: componentes reutilizables de la interfaz.
- `pages/`: páginas y módulos principales de la aplicación.
- `services/`: comunicación con el backend y servicios de autenticación.
- `public/`: imágenes, iconos y otros recursos estáticos.
- `App.tsx`: componente principal, navegación y control de autenticación.
- `main.tsx`: punto de entrada de React.

## Módulos principales

### 1. Inicio de sesión
- Autenticación de usuarios.
- Recuperación de contraseña.
- Control de sesión.

### 2. Dashboard
- Vista principal de la aplicación.
- Acceso a los módulos del sistema.

### 3. Gestión de pacientes
- Registro de pacientes.
- Consulta y búsqueda.
- Edición de información personal.
- Asociación de departamento y municipio mediante catálogos.

### 4. Gestión de atenciones
- Registro de atenciones odontológicas.
- Asociación con pacientes.
- Registro de fechas, horarios, aseguradoras y profesionales.
- Registro de diagnósticos hospitalarios y bucales.
- Registro del plan de tratamiento y observaciones.

### 5. Imágenes diagnósticas
- Carga de imágenes.
- Consulta de imágenes registradas.
- Asociación de imágenes con pacientes y atenciones.
- Gestión de información relacionada con los diagnósticos.

### 6. Diagnósticos
- Consulta de códigos CIE-10.
- Gestión de diagnósticos hospitalarios.
- Gestión de diagnósticos bucales.

### 7. Importación de datos
- Módulo para importar información mediante archivos.
- Organización de registros para su incorporación al sistema.

### 8. Reportes
- Consulta y generación de reportes.
- Visualización de información registrada.

### 9. Configuración y administración
- Gestión de profesionales.
- Gestión de aseguradoras.
- Consulta de auditoría.
- Configuración del sistema y perfil.

## Roles y permisos

La aplicación contempla los siguientes roles:

| Rol | Descripción |
|---|---|
| Administrador | Acceso a funciones administrativas y gestión del sistema. |
| Odontólogo | Acceso a las funciones operativas relacionadas con pacientes, atenciones e imágenes, según los permisos establecidos. |

Los permisos deben validarse también desde el backend para evitar depender exclusivamente de las restricciones de la interfaz.

## Requisitos previos

Para ejecutar el proyecto localmente se necesita:

- Node.js.
- npm.
- Git.
- Acceso a las variables de entorno de Supabase.
- Backend disponible y configurado.

## Instalación y ejecución

### 1. Clonar el repositorio

```bash
git clone https://github.com/xtevensab007/gestion-imagenes-odontologicas.git
```

### 2. Ingresar al directorio

```bash
cd gestion-imagenes-odontologicas
```

### 3. Instalar dependencias

```bash
npm install
```

### 4. Configurar variables de entorno

Crear un archivo `.env` en la raíz del proyecto y agregar las variables correspondientes.

```env
VITE_SUPABASE_URL=URL_DE_SUPABASE
VITE_SUPABASE_KEY=CLAVE_PUBLICA_DE_SUPABASE
VITE_API_URL=URL_BASE_DEL_BACKEND
```

Los valores deben corresponder al proyecto y al entorno que se esté utilizando.

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

Vite mostrará la dirección local para abrir la aplicación en el navegador, normalmente:

```text
http://localhost:5173
```

### 6. Compilar para producción

```bash
npm run build
```

### 7. Ejecutar vista previa de producción

```bash
npm run preview
```

## Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_SUPABASE_URL` | URL del proyecto de Supabase. |
| `VITE_SUPABASE_KEY` | Clave pública utilizada para inicializar Supabase. |
| `VITE_API_URL` | URL base del backend. |

**Importante:** No se deben subir archivos `.env` con valores reales al repositorio. Se recomienda mantener un `.env.example` con nombres de variables y valores de ejemplo.

Las variables con prefijo `VITE_` quedan disponibles en el código del frontend. Nunca se deben almacenar claves privadas o secretos administrativos en ellas.

## Conexión con el backend

El frontend consume una API REST desarrollada con FastAPI.

**URL del backend:**

https://hospital-backend-43np.onrender.com

**Documentación interactiva:**

https://hospital-backend-43np.onrender.com/docs

**Prefijo de los endpoints:**

```text
/api/v1
```

La comunicación se centraliza principalmente mediante los servicios ubicados en `src/services/`.

Estos servicios permiten realizar operaciones HTTP como:

- GET: consultar información.
- POST: crear registros.
- PATCH: actualizar registros.
- PUT: crear o reemplazar información.
- DELETE: inactivar o eliminar registros según la lógica del backend.

Las solicitudes protegidas utilizan el token de sesión de Supabase cuando corresponde.

## Autenticación

La autenticación se implementa mediante `@supabase/supabase-js`.

Las principales funcionalidades son:

- Inicio de sesión con correo y contraseña.
- Consulta de sesión activa.
- Obtención del token de acceso.
- Cierre de sesión.
- Recuperación y actualización de contraseña.
- Identificación del rol del usuario.

El archivo `src/services/supabase.ts` contiene la inicialización del cliente de Supabase y las funciones relacionadas con la sesión.

## Despliegue

### Frontend

La aplicación está desplegada en Vercel.

**URL de producción:**

https://gestion-imagenes-odontologicas.vercel.app/

La configuración de despliegue utiliza:
- Framework: Vite.
- Directorio raíz: `./`.
- Directorio de salida: `dist`.
- Rama principal: `main`.

Las variables de entorno deben configurarse también en el panel de Vercel.

### Backend

El backend está desplegado en Render y expone los servicios mediante FastAPI.

La disponibilidad del frontend depende de que el backend y los servicios de autenticación estén correctamente configurados.

## Consideraciones de seguridad

- No publicar credenciales ni claves privadas en el repositorio.
- Utilizar variables de entorno para la configuración.
- Validar los datos tanto en frontend como en backend.
- Proteger los endpoints que contienen información clínica.
- Verificar los permisos de cada rol desde el servidor.
- Mantener control de acceso a las imágenes diagnósticas.
- Evitar exponer información clínica en registros o mensajes de error.
- Utilizar conexiones HTTPS en los entornos desplegados.

## Estado del proyecto

Proyecto desarrollado en el marco de la iniciativa de Cátedra Nómada de Ingeniería de Sistemas, con el Hospital Alma Mater como cooperante.

**Nombre:** Sistema de Gestión de Imágenes Odontológicas.

**Institución cooperante:** Hospital Alma Mater.

**Tecnologías principales:** React, TypeScript, Vite, FastAPI y Supabase.