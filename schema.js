import Joi from 'joi';

// For creating new listings (image required)
const listingSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    image: Joi.object({
      filename: Joi.string().required(),
      url: Joi.string().uri().required()
    }).required()
  }).required()
});

// For updating listings (image optional)
const listingUpdateSchema = Joi.object({
  listing: Joi.object({
    title: Joi.string().required(),
    description: Joi.string().required(),
    location: Joi.string().required(),
    country: Joi.string().required(),
    price: Joi.number().required().min(0),
    image: Joi.object({
      filename: Joi.string().optional(),
      url: Joi.string().uri().optional()
    }).optional()
  }).required()
});

const reviewSchema = Joi.object({
  review: Joi.object({
    rating: Joi.number().required().min(1).max(5),
    comment: Joi.string().required()
  }).required()
});

// Export everything ONLY ONCE at the end
export { listingSchema, listingUpdateSchema, reviewSchema };