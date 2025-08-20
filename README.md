<p align="center">
  <img src="docs/banner.png" alt="Digital Developer" />
</p>

## Digital Developer

Aplicación web con React 19, TypeScript y Vite 7 que muestra tarjetas de productos con selección de talla y un carrito de compras flotante. Utiliza Tailwind CSS 4 (vía plugin), CSS Modules, Zustand para estado global y React Toastify para notificaciones.

### Características

- Visualización de productos con imagen, precio y variaciones de talla
- Carrito de compras flotante con contador, listado y eliminación de ítems
- Notificaciones al agregar productos al carrito
- Alias de importación `@digital-developer` hacia `src`
- Tailwind 4 sin configuración adicional + CSS Modules

### Requisitos

- Node.js >= 20.19.0 o Bun >= 1.2.20

### Cómo instalar Node.js o Bun

#### Node.js

- Windows con nvm-windows:

```powershell
winget install -e --id CoreyButler.NVMforWindows
nvm install 20
nvm use 20
node -v
```

- macOS con Homebrew:

```bash
brew install node
node -v
```

- macOS/Linux con nvm:

```bash
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.7/install.sh | bash
export NVM_DIR="$HOME/.nvm"
[ -s "$NVM_DIR/nvm.sh" ] && . "$NVM_DIR/nvm.sh"
nvm install 20
nvm use 20
node -v
```

#### Bun

- Windows (PowerShell):

```powershell
irm bun.sh/install.ps1 | iex
bun -v
```

- macOS/Linux:

```bash
curl -fsSL https://bun.sh/install | bash
export BUN_INSTALL="$HOME/.bun"
export PATH="$BUN_INSTALL/bin:$PATH"
bun -v
```

### Instalación

```bash
bun install
```

```bash
npm install
```

```bash
pnpm install
```

```bash
yarn install
```

### Ejecución y scripts

Desarrollo (HMR):

```bash
npm run dev
```

```bash
bun run dev
```

Build de producción:

```bash
npm run build
```

```bash
bun run build
```

Previsualización del build:

```bash
npm run preview
```

```bash
bun run preview
```

Linting:

```bash
npm run lint
```

```bash
bun run lint
```

### Vista previa

| Preview 1                                    | Preview 2                                    | Preview 3                                    |
| -------------------------------------------- | -------------------------------------------- | -------------------------------------------- |
| <img src="docs/preview-1.png" width="320" /> | <img src="docs/preview-2.png" width="320" /> | <img src="docs/preview-3.png" width="320" /> |

### Estructura del proyecto

```text
digital-developer/
  ├─ src/
  │  ├─ assets/img/
  │  ├─ components/
  │  │  ├─ Cards/ProductCard/
  │  │  └─ ShoppingCart/
  │  ├─ stores/
  │  ├─ utils/
  │  ├─ App.tsx
  │  └─ index.css
  ├─ public/
  ├─ index.html
  ├─ vite.config.ts
  └─ package.json
```

### Configuración y stack

- React 19 + TypeScript + Vite 7
- Tailwind 4 vía `@tailwindcss/vite` con importación directa en `src/index.css`
- CSS Modules por componente
- Estado global con Zustand
- Notificaciones con `react-toastify`
- Iconos con `@heroicons/react`
- Manejo de clic fuera con `react-outside-click-handler`

Alias en Vite:

```ts
resolve: {
  alias: {
    '@digital-developer': path.resolve(__dirname, 'src'),
  },
},
```

Importación de Tailwind en `src/index.css`:

```css
@import 'tailwindcss';
```

Formateo de precios (Quetzales):

```ts
export const QTZFormatter = (price: number) => {
  return price.toLocaleString('es-GT', {
    style: 'currency',
    currency: 'GTQ',
  });
};
```

### Componentes principales

- ProductCard: `leftLetters`, `title`, `price`, `image`, `leftBackgroundColor` ('red' | 'white'), `imgSize` ('medium' | 'large'), `addToCart`, `reflection` ('below' | 'right')
- ShoppingCart: botón flotante con contador y menú desplegable para ver/eliminar ítems
- Estado (Zustand): interfaz base del carrito

```ts
export interface CartItem {
  id: number;
  name: string;
  price: number;
  quantity: number;
  size: string;
}
```

### Uso en desarrollo

1. Instala dependencias
2. Ejecuta `npm run dev` o `bun run dev`
3. Abre `http://localhost:5173`
4. Agrega productos y administra el carrito desde el ícono superior derecho

### Autor

Guido López — https://github.com/fidaay
