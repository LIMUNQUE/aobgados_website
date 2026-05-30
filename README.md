# Abogados del Ecuador — React Template

Template basado en [abogadosdelecuador.com](https://abogadosdelecuador.com/)  
Directorio de Profesionales del Derecho en Ecuador.

## 🚀 Inicio Rápido

```bash
# 1. Instalar dependencias
npm install

# 2. Modo desarrollo
npm run dev

# 3. Build para producción
npm run build
```

## 📁 Estructura del Proyecto

```
src/
├── main.jsx              # Entry point
├── App.jsx               # Ensamblaje de secciones
├── index.css             # Variables globales, tipografía, utilidades
└── components/
    ├── Navbar.jsx/.css       # Barra de navegación fija con scroll effect
    ├── Hero.jsx/.css         # Hero con buscador y estadísticas
    ├── About.jsx/.css        # Quiénes Somos + valores clave
    ├── Values.jsx/.css       # Filosofía, Misión y Visión
    ├── AreasDelDerecho.jsx   # Grid de 18 áreas del derecho
    ├── Directorio.jsx/.css   # Cards de abogados con filtros
    ├── AbogadoDestacado.jsx  # Perfil destacado
    ├── Contacto.jsx/.css     # Formulario de contacto
    └── Footer.jsx/.css       # Footer completo
```

## 🎨 Paleta de Colores

| Variable       | Valor     | Uso                     |
|---------------|-----------|-------------------------|
| `--navy`      | `#0D1B2A` | Fondo principal oscuro  |
| `--gold`      | `#C9A84C` | Acento dorado (botones) |
| `--cream`     | `#FAF7F0` | Fondos secciones claras |
| `--white`     | `#FFFFFF` | Cards y formularios     |

## 🔧 Personalización

1. **Datos de abogados**: Edita el array `ABOGADOS` en `Directorio.jsx`
2. **Áreas del derecho**: Edita el array `AREAS` en `AreasDelDerecho.jsx`
3. **Estadísticas del hero**: Edita el array dentro de `Hero.jsx`
4. **Colores**: Modifica las variables en `index.css` (`:root`)
5. **Fuentes**: Cambia en `index.html` (Google Fonts) y `index.css`

## 📦 Dependencias

- React 18
- Vite 5
- lucide-react (íconos)
- Google Fonts: Playfair Display + Lato

## ⚠️ Aviso Legal

Este template es de uso informativo y educativo.  
El contenido y los datos de abogados en el directorio son ficticios (mock data).
