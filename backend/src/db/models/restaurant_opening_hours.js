const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const restaurant_opening_hours = sequelize.define(
    'restaurant_opening_hours',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

day_of_week: {
        type: DataTypes.ENUM,
      
      

        values: [

"monday",


"tuesday",


"wednesday",


"thursday",


"friday",


"saturday",


"sunday"

        ],

      },

opens_at: {
        type: DataTypes.TEXT,
      
      

      },

closes_at: {
        type: DataTypes.TEXT,
      
      

      },

is_closed: {
        type: DataTypes.BOOLEAN,
      
        allowNull: false,
        defaultValue: false,
      
      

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

  restaurant_opening_hours.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity





















//end loop



    db.restaurant_opening_hours.belongsTo(db.restaurants, {
      as: 'restaurant',
      foreignKey: {
        name: 'restaurantId',
      },
      constraints: false,
    });




    db.restaurant_opening_hours.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.restaurant_opening_hours.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return restaurant_opening_hours;
};


