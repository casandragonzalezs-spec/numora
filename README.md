# Numora - Análisis Financiero con IA

Plataforma inteligente de análisis financiero y gestión de riesgos para empresas modernas, impulsada por IA.

## Características

- 📊 **Análisis Financiero Inteligente**: Carga tus estados financieros y obtén análisis detallados generados por IA
- 💹 **Bot de Trading Automático**: Monitorea el estado en tiempo real de tu bot de trading
- 📈 **Dashboard Interactivo**: Visualiza tus métricas financieras en tiempo real
- 🔐 **Autenticación Segura**: Integración con Firebase para máxima seguridad
- 🎨 **Interfaz Moderna**: Diseño responsivo y atractivo con Tailwind CSS

## Tech Stack

- **Frontend**: React 19, TypeScript, Vite, Tailwind CSS
- **Backend**: Express.js (Node.js)
- **Base de Datos**: Firebase Firestore
- **Autenticación**: Firebase Auth
- **IA**: Google Gemini API
- **Visualización**: Recharts

## Instalación

1. **Clonar el repositorio**
   ```bash
   git clone https://github.com/tu-usuario/numora.git
   cd numora
   ```

2. **Instalar dependencias**
   ```bash
   npm install
   ```

3. **Configurar variables de entorno**
   ```bash
   cp .env.example .env
   # Editar .env con tus credenciales
   ```

4. **Iniciar servidor de desarrollo**
   ```bash
   npm run dev
   ```

5. **Iniciar servidor backend**
   ```bash
   npm run server
   ```

## Scripts Disponibles

- `npm run dev`: Inicia el servidor de desarrollo de Vite
- `npm run server`: Inicia el servidor Express
- `npm run build`: Construye la aplicación para producción
- `npm run preview`: Visualiza la construcción de producción localmente
- `npm run lint`: Ejecuta ESLint

## Estructura del Proyecto

```
numora/
├── src/
│   ├── components/       # Componentes React
│   ├── pages/           # Páginas principales
│   ├── context/         # Context API
│   ├── App.tsx          # Componente principal
│   └── main.tsx         # Entrada de la aplicación
├── server.ts            # Servidor Express
├── vite.config.ts       # Configuración de Vite
├── tsconfig.json        # Configuración de TypeScript
└── package.json         # Dependencias del proyecto
```

## Configuración Firebase

La aplicación utiliza Firebase para:
- Autenticación de usuarios
- Almacenamiento de reportes en Firestore
- Autenticación OAuth

Asegúrate de tener un proyecto en Firebase con la configuración adecuada.

## API Endpoints

El servidor backend expone los siguientes endpoints:

- `GET /api/health` - Verificar estado del servidor
- `GET /api/bot/status` - Obtener estado actual del bot
- `POST /api/bot/symbol` - Cambiar símbolo de seguimiento
- `POST /api/bot/order` - Ejecutar una orden de trading

## Contribuir

Las contribuciones son bienvenidas. Por favor:

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## Licencia

Este proyecto está bajo la Licencia MIT. Ver el archivo `LICENSE` para más detalles.

## Contacto

Para más información, visita: https://numora-an-lisis-financiero-con-ia-195468556386.us-east1.run.app

## Roadmap

- [ ] Autenticación de dos factores
- [ ] Exportación de reportes en PDF
- [ ] Integración con más fuentes de datos
- [ ] Soporte multiidioma
- [ ] Aplicación móvil
- [ ] WebSocket para actualizaciones en tiempo real
