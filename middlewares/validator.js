const Joi = require('joi');
const { BadRequestError } = require('../utils/errors');

const validate = (schema, source = 'body') => {
  return (req, res, next) => {
    const data = req[source];
    const { error } = schema.validate(data, {
      abortEarly: false,
      allowUnknown: false
    });

    if (error) {
      const errorMessage = error.details.map(detail => detail.message).join(', ');
      return next(new BadRequestError(errorMessage));
    }

    next();
  };
};

const validateQuery = (schema) => validate(schema, 'query');
const validateParams = (schema) => validate(schema, 'params');
const validateBody = (schema) => validate(schema, 'body');

module.exports = {
  validate,
  validateQuery,
  validateParams,
  validateBody,
  Joi
};