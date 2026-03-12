# ecommerce-mobile

App móvil e-commerce construida con Expo (React Native), Expo Router, React Query y Zustand.

## Stack

- **Expo SDK 52** + **Expo Router** (file-based navigation)
- **React Query** — cache de datos del servidor
- **Zustand** — estado global (auth, cart)
- **NativeWind** — Tailwind CSS para React Native
- **Firebase Auth** — autenticación (email, Google, Apple)
- **Firebase Cloud Messaging** — push notifications
- **expo-image** — carga optimizada de imágenes

## Estructura

```
app/                        # Expo Router (file-based)
  (tabs)/                   # Tab navigator (5 tabs)
    index.tsx               # Home
    categories.tsx          # Categorías
    cart.tsx                # Carrito
    wishlist.tsx            # Favoritos
    profile.tsx             # Perfil
  (auth)/                   # Stack de auth
    login.tsx               # Login
    register.tsx            # Registro
    forgot-password.tsx     # Recuperar contraseña
  (onboarding)/             # Onboarding slides
  product/[slug].tsx        # Detalle de producto
  category/[id].tsx         # Productos por categoría
  search.tsx                # Búsqueda
  checkout.tsx              # Checkout flow
  order/[id].tsx            # Detalle de orden
  orders.tsx                # Historial
  addresses.tsx             # Gestión de direcciones
  settings.tsx              # Configuración

src/
  api/                      # Capa HTTP (Axios + interceptors)
  hooks/                    # React Query hooks
  store/                    # Zustand stores
  components/               # Componentes reutilizables
    ui/                     # Button, Input, Card, Badge, Price, etc.
    product/                # ProductCard, ProductGrid
    home/                   # BannerCarousel, CategoryPills
    cart/                   # CartItemRow, CartSummary
  theme/                    # Design tokens
  constants/                # Config, feature flags, query keys
```

## Quick Start

### 1. Instalar dependencias

```bash
npm install
```

### 2. Configurar Firebase

- Crear proyecto en Firebase Console
- Descargar `google-services.json` (Android) y `GoogleService-Info.plist` (iOS)
- Colocarlos en la raíz del proyecto

### 3. Configurar API URL

Editar `src/constants/index.ts` o usar variable de entorno:

```bash
EXPO_PUBLIC_API_BASE_URL=http://localhost:4000/api/v1
```

### 4. Arrancar

```bash
npm start
```

Escanear QR con Expo Go o usar development build.

## Builds

```bash
# Development build
eas build --profile development

# Preview (testing interno)
eas build --profile preview

# Production
eas build --profile production

# Submit to stores
eas submit --platform ios
eas submit --platform android
```
