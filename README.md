# Inngest Testing Project

Proyecto básico para experimentar con [Inngest](https://www.inngest.com/) usando TypeScript, Express y el Inngest Dev Server.

## Requisitos

- Node.js v18+
- npm

## Instalación

```bash
npm install
```

## Desarrollo

Para ejecutar el proyecto localmente necesitas dos terminales:

1. **Terminal 1: Iniciar el servidor de la aplicación**
   ```bash
   npm run dev
   ```

2. **Terminal 2: Iniciar el Inngest Dev Server**
   ```bash
   npm run inngest
   ```

## Probar eventos

Puedes disparar el flujo de procesamiento de pedidos usando `curl`:

```bash
curl -X POST http://localhost:3000/trigger -H "Content-Type: application/json" -d '{"orderId": "ORD-123", "amount": 150}'
```

Luego visita [http://localhost:8288](http://localhost:8288) para ver la ejecución en tiempo real.
