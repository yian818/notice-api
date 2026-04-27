const express = require('express');
const router = express.Router();
const NotificationController = require('../controllers/notificationController');
const { validateBody, validateParams, validateQuery } = require('../middlewares/validator');
const {
  sendNotificationSchema,
  getNotificationsSchema,
  notificationIdSchema,
  markAsReadSchema,
  deleteNotificationSchema
} = require('../utils/validations');

router.post('/', 
  validateBody(sendNotificationSchema),
  NotificationController.sendNotification
);

router.get('/', 
  validateQuery(getNotificationsSchema),
  NotificationController.getNotifications
);

router.get('/unread/count', 
  NotificationController.getUnreadCount
);

router.get('/:id', 
  validateParams(notificationIdSchema),
  NotificationController.getNotificationById
);

router.put('/:id/read', 
  validateParams(markAsReadSchema),
  NotificationController.markAsRead
);

router.post('/mark-read', 
  NotificationController.markManyAsRead
);

router.delete('/:id', 
  validateParams(deleteNotificationSchema),
  NotificationController.deleteNotification
);

router.post('/batch-delete', 
  NotificationController.deleteManyNotifications
);

module.exports = router;