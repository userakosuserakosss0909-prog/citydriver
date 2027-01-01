import { createServer } from 'node:http';
import { Server } from 'socket.io';

const httpServer = createServer();

const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const players = {};

io.on('connection', (socket) => {
  console.log('Player connected:', socket.id);

  // Στέλνουμε στον νέο παίκτη τους ήδη συνδεδεμένους παίκτες
  socket.emit('players:current', players);

  // Προσθέτουμε τον νέο παίκτη
  players[socket.id] = {
    x: 0,
    y: 0,
    z: 0,
    rotation: 0
  };

  socket.broadcast.emit('player:joined', {
    id: socket.id,
    ...players[socket.id]
  });

  // Λαμβάνουμε τη θέση του παίκτη
  socket.on('player:update', (data) => {
    if (
      !data ||
      typeof data.x !== 'number' ||
      typeof data.y !== 'number' ||
      typeof data.z !== 'number' ||
      typeof data.rotation !== 'number'
    ) {
      return;
    }

    players[socket.id] = {
      x: data.x,
      y: data.y,
      z: data.z,
      rotation: data.rotation
    };

    socket.broadcast.emit('player:moved', {
      id: socket.id,
      ...players[socket.id]
    });
  });

  // Όταν αποσυνδεθεί ένας παίκτης
  socket.on('disconnect', () => {
    delete players[socket.id];

    io.emit('player:left', socket.id);

    console.log('Player disconnected:', socket.id);
  });
});

const PORT = process.env.PORT || 3000;

httpServer.listen(PORT, () => {
  console.log(`Multiplayer server running on port ${PORT}`);
});
