import express from 'express';
import { createServer } from 'http';
import { Server } from 'socket.io';
import { engine } from 'express-handlebars';
import mongoose from 'mongoose';
import path from 'path';
import cookieParser from 'cookie-parser';

// Importación de Enrutadores
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';

const app = express();
const PORT = 8080;

// Configuración de Servidor HTTP y WebSockets integrados
const httpServer = createServer(app);
const io = new Server(httpServer);

// Conexión estable con MongoDB (Mongoose) a la base de datos 'ecommerce'
mongoose.connect('mongodb://127.0.0.1:27017/ecommerce')
    .then(() => console.log('Conexión exitosa a la base de datos MongoDB'))
    .catch(error => console.error('Error al conectar a MongoDB:', error));


// Configuración del Motor de Plantillas Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.resolve('src/views'));

// Middlewares estándar para parsear JSON y formularios de forma nativa
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.resolve('src/public')));

// Middleware estratégico para inyectar nuestra instancia de Socket.io (io) en las peticiones HTTP (req)
app.use((req, res, next) => {
    req.io = io;
    next();
});

// Configuración y montaje de rutas principales
app.use('/', viewsRouter);
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// Manejador del canal de comunicación WebSocket
io.on('connection', (socket) => {
    console.log(`Nuevo cliente web conectado. ID: ${socket.id}`);
});

// Lanzamiento oficial del servidor en el puerto 8080
httpServer.listen(PORT, () => {
    console.log(`Servidor backend ejecutándose con éxito en el puerto ${PORT}`);
});