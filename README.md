# Sistema de Gestión de Emprendimiento Tecnológico

Sistema completo de gestión empresarial con backend en Node.js/Next.js y base de datos MySQL (compatible con Neon Postgres).

## Estructura del Proyecto

\`\`\`
├── app/
│   ├── api/              # Rutas de la API
│   │   ├── proveedores/  # Gestión de proveedores
│   │   ├── productos/    # Gestión de productos
│   │   ├── ventas/       # Gestión de ventas
│   │   ├── cuotas/       # Gestión de cuotas
│   │   ├── clientes/     # Gestión de clientes
│   │   ├── notificaciones/ # Sistema de notificaciones
│   │   └── reportes/     # Endpoints de reportes
│   ├── proveedores/      # Página de proveedores
│   ├── productos/        # Página de productos
│   ├── ventas/           # Página de ventas
│   ├── cuotas/           # Página de cuotas
│   ├── deudas/           # Página de deudas
│   ├── reportes/         # Página de reportes
│   ├── layout.tsx        # Layout principal
│   └── page.tsx          # Dashboard principal
├── components/           # Componentes React
│   ├── dashboard/        # Componentes del dashboard
│   ├── proveedores/      # Componentes de proveedores
│   ├── productos/        # Componentes de productos
│   ├── ventas/           # Componentes de ventas
│   ├── cuotas/           # Componentes de cuotas
│   ├── deudas/           # Componentes de deudas
│   ├── reportes/         # Componentes de reportes
│   ├── ui/               # Componentes de UI (shadcn)
│   ├── sidebar.tsx       # Barra lateral de navegación
│   ├── realtime-provider.tsx # Provider de actualizaciones en tiempo real
│   └── notificaciones-badge.tsx # Badge de notificaciones
├── lib/
│   ├── db.ts             # Configuración de base de datos
│   ├── types.ts          # Tipos TypeScript
│   └── realtime.ts       # Cliente de actualizaciones en tiempo real
└── scripts/              # Scripts SQL
    ├── 001_create_tables.sql  # Creación de tablas
    └── 002_seed_data.sql      # Datos de ejemplo
\`\`\`

## Configuración

### Variables de Entorno

Crea un archivo \`.env.local\` con:

\`\`\`
DATABASE_URL=your_neon_or_mysql_connection_string
\`\`\`

### Base de Datos

1. Ejecuta los scripts SQL en orden:
   - \`001_create_tables.sql\` - Crea la estructura de tablas
   - \`002_seed_data.sql\` - Inserta datos de ejemplo (opcional)

## Características Implementadas

### Módulos Principales

✅ **Proveedores**
- Listado de proveedores con información de contacto
- Gestión de productos por proveedor con precios
- Control de deudas y movimientos

✅ **Productos**
- Catálogo completo con categorías
- Alertas de stock bajo
- Comparación de precios entre proveedores
- Filtros por categoría y estado

✅ **Ventas**
- Registro de ventas con múltiples productos
- Cálculo automático de costos, ganancias y márgenes
- Soporte para Mercado Libre y ventas locales
- Tracking de liquidaciones
- Múltiples medios de pago

✅ **Cuotas de Clientes**
- Planes de cuotas personalizables (semanal/mensual)
- Registro de pagos individuales
- Tracking automático de progreso
- Alertas de cuotas vencidas
- Cálculo de saldos pendientes

✅ **Deudas con Proveedores**
- Control de movimientos (compras, pagos, ajustes)
- Cálculo de saldos por proveedor
- Historial de transacciones

✅ **Dashboard**
- Métricas en tiempo real
- Gráficos de ventas semanales
- Ranking de productos más vendidos
- Alertas de stock bajo
- Próximas cuotas a cobrar

✅ **Reportes**
- Análisis por medio de pago
- Análisis por canal (Local vs Mercado Libre)
- Productos más vendidos
- Ganancias por período

✅ **Actualizaciones en Tiempo Real**
- Sistema de eventos con hooks personalizados
- Actualización automática del dashboard
- Badge de notificaciones con contador
- Preparado para Socket.IO en producción

### Tecnologías Utilizadas

- **Framework**: Next.js 16 App Router
- **Frontend**: React 19 + TypeScript
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Charts**: Recharts
- **Base de Datos**: Neon Postgres (compatible con MySQL)
- **Realtime**: Sistema de eventos custom (preparado para Socket.IO)

### Diseño

- Interfaz minimalista inspirada en Apple/Tesla
- Modo oscuro completo
- Responsive para desktop y móvil
- Paleta de colores: grises, blanco y azul como acento

## Próximos Pasos para Producción

1. **Conectar Socket.IO real**
   - Reemplazar \`lib/realtime.ts\` con socket.io-client
   - Configurar servidor Socket.IO en Next.js
   - Emitir eventos desde las API routes

2. **Implementar funcionalidades completas**
   - Formularios de creación/edición de todas las entidades
   - Modales de confirmación para eliminaciones
   - Validación de formularios con Zod
   - Manejo de errores robusto

3. **Optimizaciones**
   - Implementar caché con SWR o React Query
   - Paginación en listados largos
   - Lazy loading de componentes pesados
   - Optimización de imágenes

4. **Seguridad**
   - Autenticación de usuarios
   - Roles y permisos
   - Validación de datos en el servidor
   - Rate limiting en API routes

5. **Deployment**
   - Configurar para Electron si se desea app de escritorio
   - Deployment en Vercel
   - Configurar variables de entorno en producción
   - Backup automático de base de datos

## Uso

\`\`\`bash
# Instalar dependencias
npm install

# Ejecutar en desarrollo
npm run dev

# Build para producción
npm run build

# Ejecutar en producción
npm start
\`\`\`

El sistema estará disponible en \`http://localhost:3000\`

## Estructura Modular

El código está organizado de forma modular para facilitar:
- Mantenimiento y escalabilidad
- Conversión futura a aplicación Electron
- Reutilización de componentes
- Testing independiente de módulos
\`\`\`
