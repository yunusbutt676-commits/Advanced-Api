import Notification from '../models/Notification.js';

const clients = new Map(); // userId => res (SSE connections)

export const subscribeNotifications = (req, res) => {
  const userId = req.user._id.toString();

  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    Connection: 'keep-alive',
  });
  res.write('\n');

  clients.set(userId, res);

  req.on('close', () => {
    clients.delete(userId);
  });
};

export const sendNotification = async (userId, message) => {
  const notification = await Notification.create({ userId, message });

  const res = clients.get(userId.toString());
  if (res) {
    res.write(`data: ${JSON.stringify(notification)}\n\n`);
  }
};

export const getNotifications = async (req, res) => {
  const notifications = await Notification.find({ userId: req.user._id }).sort({ createdAt: -1 });
  res.json(notifications);
};

// NEW: Create notification via POST
export const createNotification = async (req, res) => {
  try {
    const { userId, message, read } = req.body;
    const notification = await Notification.create({
      userId,
      message,
      read: read || false,
    });
    res.status(201).json(notification);

    // Optionally send real-time notification to connected client
    if (clients.has(userId.toString())) {
      const clientRes = clients.get(userId.toString());
      clientRes.write(`data: ${JSON.stringify(notification)}\n\n`);
    }
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};
