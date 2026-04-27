const Joi = require('joi');

const sendNotificationSchema = Joi.object({
  title: Joi.string()
    .required()
    .min(1)
    .max(100)
    .messages({
      'string.base': '标题必须是字符串',
      'string.empty': '标题不能为空',
      'string.min': '标题至少需要1个字符',
      'string.max': '标题不能超过100个字符',
      'any.required': '标题是必填项'
    }),
  
  content: Joi.string()
    .required()
    .min(1)
    .max(1000)
    .messages({
      'string.base': '内容必须是字符串',
      'string.empty': '内容不能为空',
      'string.min': '内容至少需要1个字符',
      'string.max': '内容不能超过1000个字符',
      'any.required': '内容是必填项'
    }),
  
  recipientId: Joi.string()
    .required()
    .pattern(/^[a-zA-Z0-9-]+$/)
    .messages({
      'string.base': '接收者ID必须是字符串',
      'string.empty': '接收者ID不能为空',
      'string.pattern.base': '接收者ID格式不正确',
      'any.required': '接收者ID是必填项'
    }),
  
  type: Joi.string()
    .valid('system', 'message', 'alert', 'info')
    .default('info')
    .messages({
      'string.base': '类型必须是字符串',
      'any.only': '类型必须是 system、message、alert 或 info'
    }),
  
  priority: Joi.number()
    .integer()
    .min(1)
    .max(5)
    .default(3)
    .messages({
      'number.base': '优先级必须是数字',
      'number.integer': '优先级必须是整数',
      'number.min': '优先级最小值为1',
      'number.max': '优先级最大值为5'
    })
});

const getNotificationsSchema = Joi.object({
  page: Joi.number()
    .integer()
    .min(1)
    .default(1)
    .messages({
      'number.base': '页码必须是数字',
      'number.integer': '页码必须是整数',
      'number.min': '页码最小值为1'
    }),
  
  pageSize: Joi.number()
    .integer()
    .min(1)
    .max(100)
    .default(10)
    .messages({
      'number.base': '每页数量必须是数字',
      'number.integer': '每页数量必须是整数',
      'number.min': '每页数量最小值为1',
      'number.max': '每页数量最大值为100'
    }),
  
  isRead: Joi.boolean()
    .messages({
      'boolean.base': 'isRead必须是布尔值'
    }),
  
  type: Joi.string()
    .valid('system', 'message', 'alert', 'info')
    .messages({
      'string.base': '类型必须是字符串',
      'any.only': '类型必须是 system、message、alert 或 info'
    }),
  
  recipientId: Joi.string()
    .pattern(/^[a-zA-Z0-9-]+$/)
    .messages({
      'string.base': '接收者ID必须是字符串',
      'string.pattern.base': '接收者ID格式不正确'
    })
});

const notificationIdSchema = Joi.object({
  id: Joi.string()
    .required()
    .pattern(/^[a-zA-Z0-9-]+$/)
    .messages({
      'string.base': '通知ID必须是字符串',
      'string.empty': '通知ID不能为空',
      'string.pattern.base': '通知ID格式不正确',
      'any.required': '通知ID是必填项'
    })
});

const markAsReadSchema = Joi.object({
  id: Joi.string()
    .required()
    .pattern(/^[a-zA-Z0-9-]+$/)
    .messages({
      'string.base': '通知ID必须是字符串',
      'string.empty': '通知ID不能为空',
      'string.pattern.base': '通知ID格式不正确',
      'any.required': '通知ID是必填项'
    })
});

const deleteNotificationSchema = Joi.object({
  id: Joi.string()
    .required()
    .pattern(/^[a-zA-Z0-9-]+$/)
    .messages({
      'string.base': '通知ID必须是字符串',
      'string.empty': '通知ID不能为空',
      'string.pattern.base': '通知ID格式不正确',
      'any.required': '通知ID是必填项'
    })
});

module.exports = {
  sendNotificationSchema,
  getNotificationsSchema,
  notificationIdSchema,
  markAsReadSchema,
  deleteNotificationSchema
};