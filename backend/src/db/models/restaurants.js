const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const restaurants = sequelize.define(
    'restaurants',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

name: {
        type: DataTypes.TEXT,
      
      

      },

name_ar: {
        type: DataTypes.TEXT,
      
      

      },

description: {
        type: DataTypes.TEXT,
      
      

      },

description_ar: {
        type: DataTypes.TEXT,
      
      

      },

phone: {
        type: DataTypes.TEXT,
      
      

      },

address_text: {
        type: DataTypes.TEXT,
      
      

      },

latitude: {
        type: DataTypes.DECIMAL,
      
      

      },

longitude: {
        type: DataTypes.DECIMAL,
      
      

      },

status: {
        type: DataTypes.ENUM,
      
      

        values: [

"pending_verification",


"active",


"temporarily_closed",


"suspended"

        ],

      },

is_open_now: {
        type: DataTypes.BOOLEAN,
      
        allowNull: false,
        defaultValue: false,
      
      

      },

avg_prep_time_min: {
        type: DataTypes.INTEGER,
      
      

      },

min_order_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

delivery_fee_base: {
        type: DataTypes.DECIMAL,
      
      

      },

commission_rate: {
        type: DataTypes.DECIMAL,
      
      

      },

rating_avg: {
        type: DataTypes.DECIMAL,
      
      

      },

rating_count: {
        type: DataTypes.INTEGER,
      
      

      },

      importHash: {
        type: DataTypes.STRING(255),
        allowNull: true,
        unique: true,
      },
    },
    {
      timestamps: true,
      paranoid: true,
      freezeTableName: true,
    },
  );

  restaurants.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity







    db.restaurants.hasMany(db.restaurant_opening_hours, {
      as: 'restaurant_opening_hours_restaurant',
      foreignKey: {
          name: 'restaurantId',
      },
      constraints: false,
    });



    db.restaurants.hasMany(db.menu_items, {
      as: 'menu_items_restaurant',
      foreignKey: {
          name: 'restaurantId',
      },
      constraints: false,
    });


    db.restaurants.hasMany(db.carts, {
      as: 'carts_restaurant',
      foreignKey: {
          name: 'restaurantId',
      },
      constraints: false,
    });




    db.restaurants.hasMany(db.orders, {
      as: 'orders_restaurant',
      foreignKey: {
          name: 'restaurantId',
      },
      constraints: false,
    });




    db.restaurants.hasMany(db.reviews, {
      as: 'reviews_restaurant',
      foreignKey: {
          name: 'restaurantId',
      },
      constraints: false,
    });


    db.restaurants.hasMany(db.restaurant_payouts, {
      as: 'restaurant_payouts_restaurant',
      foreignKey: {
          name: 'restaurantId',
      },
      constraints: false,
    });





//end loop



    db.restaurants.belongsTo(db.users, {
      as: 'owner',
      foreignKey: {
        name: 'ownerId',
      },
      constraints: false,
    });



    db.restaurants.hasMany(db.file, {
      as: 'logo',
      foreignKey: 'belongsToId',
      constraints: false,
      scope: {
        belongsTo: db.restaurants.getTableName(),
        belongsToColumn: 'logo',
      },
    });

    db.restaurants.hasMany(db.file, {
      as: 'cover_photos',
      foreignKey: 'belongsToId',
      constraints: false,
      scope: {
        belongsTo: db.restaurants.getTableName(),
        belongsToColumn: 'cover_photos',
      },
    });


    db.restaurants.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.restaurants.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return restaurants;
};


