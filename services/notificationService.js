const NotificationStore = require('../data/notifications');
const { NotFoundError, BadRequestError } = require('../utils/errors');

class NotificationService {
  static async sendNotification(notificationData) {
    const notification = NotificationStore.create({
      title: notificationData.title,
      content: notificationData.content,
      recipientId: notificationData.recipientId,
      type: notificationData.type || 'info',
      priority: notificationData.priority || 3
    });

    return notification;
  }

  static async getNotificationById(id) {
    const notification = NotificationStore.findById(id);
    
    if (!notification) {
      throw new NotFoundError('通知不存在');
    }

    return notification;
  }

  static async getNotifications(query = {}) {
    const {
      recipientId,
      type,
      isRead,
      page = 1,
      pageSize = 10
    } = query;

    const filters = {};
    if (recipientId) filters.recipientId = recipientId;
    if (type) filters.type = type;
    if (isRead !== undefined) filters.isRead = isRead;

    const result = NotificationStore.findPaginated(
      filters,
      parseInt(page),
      parseInt(pageSize)
    );

    return result;
  }

  static async markAsRead(id) {
    const notification = NotificationStore.findById(id);
    
    if (!notification) {
      throw new NotFoundError('通知不存在');
    }

    if (notification.isRead) {
      return notification;
    }

    const updatedNotification = NotificationStore.markAsRead(id);
    return updatedNotification;
  }

  static async markManyAsRead(ids) {
    if (!Array.isArray(ids) || ids.length === 0) {
      throw new BadRequestError('通知ID列表不能为空');
    }

    const updatedNotifications = NotificationStore.markManyAsRead(ids);
    return {
      updated: updatedNotifications.length,
      notifications: updatedNotifications
    };
  }

  static async deleteNotification(id) {
    const notification = NotificationStore.findById(id);
    
    if (!notification) {
      throw new NotFoundError('通知不存在');
    }

    const deleted = NotificationStore.delete(id);
    return deleted;
  }

  static async deleteManyNotifications(ids) {
    if (!Array.isArray(ids) || ids.length === 0) {
      throw new BadRequestError('通知ID列表不能为空');
    }

    const deletedCount = NotificationStore.deleteMany(ids);
    return {
      deleted: deletedCount
    };
  }

  static async getUnreadCount(recipientId) {
    if (!recipientId) {
      throw new BadRequestError('接收者ID不能为空');
    }

    const count = NotificationStore.count({
      recipientId: recipientId,
      isRead: false
    });

    return {
      unreadCount: count
    };
  }
}

module.exports = NotificationService;