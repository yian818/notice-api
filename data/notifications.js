const crypto = require('crypto');

let notifications = [];

class NotificationStore {
  static generateId() {
    return crypto.randomUUID();
  }

  static create(notificationData) {
    const notification = {
      id: this.generateId(),
      title: notificationData.title,
      content: notificationData.content,
      recipientId: notificationData.recipientId,
      type: notificationData.type || 'info',
      priority: notificationData.priority || 3,
      isRead: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    
    notifications.push(notification);
    return notification;
  }

  static findById(id) {
    return notifications.find(n => n.id === id);
  }

  static findAll(filters = {}) {
    let result = [...notifications];
    
    if (filters.recipientId) {
      result = result.filter(n => n.recipientId === filters.recipientId);
    }
    
    if (filters.type) {
      result = result.filter(n => n.type === filters.type);
    }
    
    if (filters.isRead !== undefined) {
      result = result.filter(n => n.isRead === filters.isRead);
    }
    
    return result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  }

  static findPaginated(filters = {}, page = 1, pageSize = 10) {
    const allNotifications = this.findAll(filters);
    const startIndex = (page - 1) * pageSize;
    const endIndex = startIndex + pageSize;
    
    const paginatedNotifications = allNotifications.slice(startIndex, endIndex);
    
    return {
      list: paginatedNotifications,
      total: allNotifications.length,
      page: page,
      pageSize: pageSize
    };
  }

  static update(id, updateData) {
    const index = notifications.findIndex(n => n.id === id);
    if (index === -1) {
      return null;
    }
    
    notifications[index] = {
      ...notifications[index],
      ...updateData,
      updatedAt: new Date().toISOString()
    };
    
    return notifications[index];
  }

  static markAsRead(id) {
    return this.update(id, { isRead: true });
  }

  static markManyAsRead(ids) {
    const updatedNotifications = [];
    for (const id of ids) {
      const updated = this.markAsRead(id);
      if (updated) {
        updatedNotifications.push(updated);
      }
    }
    return updatedNotifications;
  }

  static delete(id) {
    const index = notifications.findIndex(n => n.id === id);
    if (index === -1) {
      return false;
    }
    
    notifications.splice(index, 1);
    return true;
  }

  static deleteMany(ids) {
    let deletedCount = 0;
    for (const id of ids) {
      if (this.delete(id)) {
        deletedCount++;
      }
    }
    return deletedCount;
  }

  static count(filters = {}) {
    return this.findAll(filters).length;
  }

  static clear() {
    notifications = [];
  }
}

module.exports = NotificationStore;