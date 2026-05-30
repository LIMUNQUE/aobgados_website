const fs = require('fs');
const path = require('path');

const dirs = [
  'src/components/ui',
  'src/components/layout',
  'src/components/sections',
  'src/hooks',
  'src/data'
];

dirs.forEach(dir => {
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
});

const moves = [
  { from: 'src/components/Navbar.jsx', to: 'src/components/layout/Navbar.jsx' },
  { from: 'src/components/Navbar.css', to: 'src/components/layout/Navbar.css' },
  { from: 'src/components/Footer.jsx', to: 'src/components/layout/Footer.jsx' },
  { from: 'src/components/Footer.css', to: 'src/components/layout/Footer.css' },

  { from: 'src/components/Hero.jsx', to: 'src/components/sections/Hero.jsx' },
  { from: 'src/components/Hero.css', to: 'src/components/sections/Hero.css' },
  { from: 'src/components/About.jsx', to: 'src/components/sections/About.jsx' },
  { from: 'src/components/About.css', to: 'src/components/sections/About.css' },
  { from: 'src/components/Values.jsx', to: 'src/components/sections/Values.jsx' },
  { from: 'src/components/Values.css', to: 'src/components/sections/Values.css' },
  { from: 'src/components/AreasDelDerecho.jsx', to: 'src/components/sections/AreasDelDerecho.jsx' },
  { from: 'src/components/AreasDelDerecho.css', to: 'src/components/sections/AreasDelDerecho.css' },
  { from: 'src/components/Directorio.jsx', to: 'src/components/sections/Directorio.jsx' },
  { from: 'src/components/Directorio.css', to: 'src/components/sections/Directorio.css' },
  { from: 'src/components/AbogadoDestacado.jsx', to: 'src/components/sections/AbogadoDestacado.jsx' },
  { from: 'src/components/AbogadoDestacado.css', to: 'src/components/sections/AbogadoDestacado.css' },
  { from: 'src/components/Contacto.jsx', to: 'src/components/sections/Contacto.jsx' },
  { from: 'src/components/Contacto.css', to: 'src/components/sections/Contacto.css' },
];

moves.forEach(move => {
  if (fs.existsSync(move.from)) {
    fs.renameSync(move.from, move.to);
  }
});

// Update App.jsx imports
let appContent = fs.readFileSync('src/App.jsx', 'utf8');
appContent = appContent.replace(/'\.\/components\/(Navbar|Footer)'/g, "'./components/layout/$1'");
appContent = appContent.replace(/'\.\/components\/(Hero|About|Values|AreasDelDerecho|Directorio|AbogadoDestacado|Contacto)'/g, "'./components/sections/$1'");
fs.writeFileSync('src/App.jsx', appContent, 'utf8');

console.log('Directories created, files moved, and App.jsx updated.');
