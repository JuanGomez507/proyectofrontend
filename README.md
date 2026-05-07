# 📈 Global Stock

Plataforma de seguimiento de mercados financieros globales construida con **React + Vite**.

---

## 🚀 Cómo correr el proyecto

### 1. Requisitos previos
Asegúrate de tener instalado **Node.js** (versión 18 o superior).
Puedes descargarlo en: https://nodejs.org

### 2. Instalar dependencias
Abre la carpeta del proyecto en tu terminal y ejecuta:

```bash
npm install
```

### 3. Correr el servidor de desarrollo
```bash
npm run dev
```

Luego abre tu navegador en: **http://localhost:5173**

---

## 📁 Estructura del proyecto

```
global-stock/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Barra de navegación
│   │   └── Footer.jsx          # Pie de página
│   ├── pages/
│   │   ├── Home.jsx            # Página de inicio
│   │   ├── About.jsx           # Nosotros
│   │   ├── Markets.jsx         # Mercados financieros
│   │   ├── Search.jsx          # Búsqueda de índices
│   │   ├── Login.jsx           # Iniciar sesión
│   │   ├── Register.jsx        # Crear cuenta
│   │   └── Dashboard/
│   │       ├── DashLayout.jsx  # Sidebar del dashboard
│   │       ├── Perfil.jsx      # Perfil de usuario
│   │       ├── Watchlist.jsx   # Lista de favoritos
│   │       ├── Guardados.jsx   # Mercados guardados
│   │       └── Reportes.jsx    # Gráficas y reportes
│   ├── AuthContext.jsx         # Estado global de autenticación
│   ├── data.js                 # Datos de mercados (mock)
│   ├── App.jsx                 # Rutas de la app
│   ├── main.jsx                # Punto de entrada
│   └── index.css               # Estilos globales
├── index.html
├── vite.config.js
└── package.json
```

---

## 🛠️ Tecnologías usadas

| Tecnología    | Uso                        |
|---------------|----------------------------|
| React 18      | Framework UI               |
| Vite          | Bundler / Dev server       |
| React Router  | Navegación entre páginas   |
| Recharts      | Gráficas de mercados       |
| CSS Modules   | Estilos por componente     |

---

## 📊 Páginas disponibles

| Ruta                      | Descripción                   |
|---------------------------|-------------------------------|
| `/`                       | Inicio con índices y noticias |
| `/nosotros`               | Información del proyecto      |
| `/mercados`               | Índices por región (US/EU/AS) |
| `/buscar`                 | Búsqueda de mercados          |
| `/login`                  | Iniciar sesión                |
| `/registro`               | Crear cuenta                  |
| `/dashboard/perfil`       | Perfil de usuario             |
| `/dashboard/watchlist`    | Lista de favoritos            |
| `/dashboard/guardados`    | Mercados guardados            |
| `/dashboard/reportes`     | Análisis y reportes           |

---

## 🔌 Conectar API real (próximo paso)

Actualmente los datos son estáticos (archivo `src/data.js`).
Para conectar una API real como **Alpha Vantage** o **Finnhub**:

1. Obtén tu API key gratuita en https://finnhub.io
2. Crea un archivo `.env` en la raíz del proyecto:
   ```
   VITE_API_KEY=tu_api_key_aqui
   ```
3. Reemplaza los datos en `src/data.js` con llamadas a `fetch`

---

## 👨‍💻 Desarrollado por
Proyecto de curso — Universidad Autónoma de Manizales
