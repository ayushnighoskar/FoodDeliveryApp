const mongoose = require('mongoose');
const Schema = mongoose.Schema;

// Define the schema for the restaurant model
const restaurantSchema = new Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: false,
    trim: true
  },
  location: {
    address: {
      type: String,
      required: true,
      trim: true
    },
    city: {
      type: String,
      required: true,
      trim: true
    },
    state: {
      type: String,
      required: true,
      trim: true
    },
    zipCode: {
      type: String,
      required: true
    },
    country: {
      type: String,
      required: true,
      trim: true
    }
  },
  contact: {
    phone: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: false
    },
    website: {
      type: String,
      required: false
    }
  },
  cuisineType: {
    type: String,
    required: true,
    enum: ['Indian', 'Chinese', 'Italian', 'Mexican', 'American', 'Other'] // Example list of cuisines
  },
  openingHours: {
    type: Map,
    of: String, // Key-value pair like 'Monday': '9:00 AM - 10:00 PM'
    required: true
  },
  menu: [{
    name: {
      type: String,
      required: true
    },
    description: {
      type: String,
      required: true
    },
    price: {
      type: Number,
      required: true
    },
    category: {
      type: String,
      required: true,
      enum: ['Starter', 'Main Course', 'Dessert', 'Beverage'] // Categories of menu items
    },
    available: {
      type: Boolean,
      default: true
    }
  }],
  rating: {
    type: Number,
    min: 0,
    max: 5,
    default: 0
  },
  reviews: [{
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User', // Assuming you have a User model
      required: true
    },
    comment: {
      type: String,
      required: true
    },
    rating: {
      type: Number,
      min: 0,
      max: 5,
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  }],
  imageUrls: [{
    type: String
  }],
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

// Create the model from the schema
const Restaurant = mongoose.model('Restaurant', restaurantSchema);

// Export the model
module.exports = Restaurant;
