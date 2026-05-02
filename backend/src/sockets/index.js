export const initSockets = (io) => {
  io.on('connection', (socket) => {
    socket.on('join', (userId) => socket.join(userId));
    socket.on('typing', ({ to, from }) => io.to(to).emit('typing', { from }));
    socket.on('message', ({ to, payload }) => io.to(to).emit('message', payload));
    socket.on('call:offer', ({ to, offer, from }) => io.to(to).emit('call:offer', { from, offer }));
    socket.on('call:answer', ({ to, answer }) => io.to(to).emit('call:answer', { answer }));
    socket.on('call:ice', ({ to, candidate }) => io.to(to).emit('call:ice', { candidate }));
    socket.on('disconnect', () => {});
  });
};
