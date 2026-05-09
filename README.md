# Loyalty Demo MVP

Demo funcional de una plataforma SaaS de fidelizacion para comercios de servicios. Incluye API REST en Node.js, Prisma con PostgreSQL y una app mobile React Native/Expo con NativeWind.

## Requisitos

- Node.js 20 o superior.
- npm.
- PostgreSQL local.
- Expo Go o emulador Android/iOS para probar la app mobile.

## Estructura

```txt
loyalty-demo/
  backend/   API REST + Prisma + seed
  mobile/    App Expo React Native + NativeWind
```

## Backend

1. Entrar al backend:

```bash
cd backend
```

2. Instalar dependencias:

```bash
npm install
```

3. Crear `.env` desde el ejemplo:

```bash
cp .env.example .env
```

4. Crear la base PostgreSQL:

```sql
CREATE DATABASE loyalty_demo;
```

5. Ejecutar migracion y generar cliente Prisma:

```bash
npm run prisma:migrate
```

6. Cargar datos demo:

```bash
npm run seed
```

7. Levantar API:

```bash
npm run dev
```

La API queda disponible en `http://localhost:4000`.

## Frontend Mobile

1. Entrar al frontend:

```bash
cd mobile
```

2. Instalar dependencias:

```bash
npm install
```

3. Crear `.env`:

```bash
echo EXPO_PUBLIC_API_URL=http://localhost:4000 > .env
```

Si usas Android Emulator y el backend corre en tu PC, usa:

```bash
EXPO_PUBLIC_API_URL=http://10.0.2.2:4000
```

En un telefono fisico, usa la IP LAN de tu computadora:

```bash
EXPO_PUBLIC_API_URL=http://192.168.1.50:4000
```

4. Levantar Expo:

```bash
npm run start
```

## Endpoints Principales

- `GET /health`
- `GET /commerces`
- `POST /commerces`
- `GET /commerces/:id`
- `GET /commerces/:commerceId/dashboard`
- `GET /commerces/:commerceId/clients`
- `POST /commerces/:commerceId/clients`
- `GET /clients/:id`
- `GET /commerces/:commerceId/rewards`
- `POST /commerces/:commerceId/rewards`
- `POST /clients/:clientId/visits`
- `POST /clients/:clientId/redeem/:rewardId`
- `GET /commerces/:commerceId/alerts/inactive-clients?days=30`

## Flujo Demo Sugerido

1. Abrir Dashboard y mostrar metricas del comercio.
2. Ir a Clientes y seleccionar un cliente.
3. Registrar visita para mostrar suma de puntos y aumento de visitas.
4. Canjear una recompensa si el cliente tiene puntos suficientes.
5. Abrir Alertas para mostrar clientes inactivos y mensajes sugeridos de reactivacion.

## Alcance

Incluye lo necesario para una demo comercial local: comercios, clientes, recompensas, visitas, canjes y alertas simuladas. No incluye login, pagos, mensajeria real, panel administrativo avanzado ni infraestructura cloud.

