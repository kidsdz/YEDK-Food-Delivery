const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const restaurant_payouts = sequelize.define(
    'restaurant_payouts',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

gross_sales_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

commission_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

net_payout_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

status: {
        type: DataTypes.ENUM,
      
      

        values: [

"pending",


"paid",


"canceled"

        ],

      },

period_start: {
        type: DataTypes.DATE,
      
      

      },

period_end: {
        type: DataTypes.DATE,
      
      

      },

paid_at: {
        type: DataTypes.DATE,
      
      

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

  restaurant_payouts.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity





















//end loop



    db.restaurant_payouts.belongsTo(db.restaurants, {
      as: 'restaurant',
      foreignKey: {
        name: 'restaurantId',
      },
      constraints: false,
    });




    db.restaurant_payouts.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.restaurant_payouts.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return restaurant_payouts;
};


