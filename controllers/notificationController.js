const NotificationService = require('../services/notificationService');
const ApiResponse = require('../utils/response');

class NotificationController {
  static async sendNotification(req, res, next) {
    try {
      const notificationData = {
        title: req.body.title,
        content: req.body.content,
        recipientId: req.body.recipientId,
        type: req.body.type,
        priority: req.body.priority
      };

      const notification = await NotificationService.sendNotification(notificationData);
      return res.status(201).json(ApiResponse.created(notification, '通知发送成功'));
    } catch (error) {
      next(error);
    }
  }

  static async getNotifications(req, res, next) {
    try {
      const query = {
        recipientId: req.query.recipientId,
        type: req.query.type,
        isRead: req.query.isRead !== undefined ? req.query.isRead === 'true' : undefined,
        page: req.query.page,
        pageSize: req.query.pageSize
      };

      const result = await NotificationService.getNotifications(query);
      return res.status(200).json(
        ApiResponse.paginated(
          result.list,
          result.page,
          result.pageSize,
          result.total
        )
      );
    } catch (error) {
      next(error);
    }
  }

  static async getNotificationById(req, res, next) {
    try {
      const { id } = req.params;
      const notification = await NotificationService.getNotificationById(id);
      return res.status(200).json(ApiResponse.success(notification));
    } catch (error) {
      next(error);
    }
  }

  static async markAsRead(req, res, next) {
    try {
      const { id } = req.params;
      const notification = await NotificationService.markAsRead(id);
      return res.status(200).json(ApiResponse.success(notification, '标记已读成功'));
    } catch (error) {
      next(error);
    }
  }

  static async markManyAsRead(req, res, next) {
    try {
      const { ids } = req.body;
      const result = await NotificationService.markManyAsRead(ids);
      return res.status(200).json(ApiResponse.success(result, `成功标记 ${result.updated} 条通知为已读`));
    } catch (error) {
      next(error);
    }
  }

  static async deleteNotification(req, res, next) {
    try {
      const { id } = req.params;
      await NotificationService.deleteNotification(id);
      return res.status(200).json(ApiResponse.success(null, '删除成功'));
    } catch (error) {
      next(error);
    }
  }

  static async deleteManyNotifications(req, res, next) {
    try {
      const { ids } = req.body;
      const result = await NotificationService.deleteManyNotifications(ids);
      return res.status(200).json(ApiResponse.success(result, `成功删除 ${result.deleted} 条通知`));
    } catch (error) {
      next(error);
    }
  }

  static async getUnreadCount(req, res, next) {
    try {
      const { recipientId } = req.query;
      const result = await NotificationService.getUnreadCount(recipientId);
      return res.status(200).json(ApiResponse.success(result));
    } catch (error) {
      next(error);
    }
  }
}

module.exports = NotificationController;