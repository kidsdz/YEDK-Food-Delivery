const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const driver_earnings = sequelize.define(
    'driver_earnings',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

delivery_fee_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

bonus_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

total_earning_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

earned_at: {
        type: DataTypes.DATE,
      
      

      },

status: {
        type: DataTypes.ENUM,
      
      

        values: [

"pending",


"paid",


"canceled"

        ],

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

  driver_earnings.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity





















//end loop



    db.driver_earnings.belongsTo(db.drivers, {
      as: 'driver',
      foreignKey: {
        name: 'driverId',
      },
      constraints: false,
    });

    db.driver_earnings.belongsTo(db.orders, {
      as: 'order',
      foreignKey: {
        name: 'orderId',
      },
      constraints: false,
    });




    db.driver_earnings.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.driver_earnings.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return driver_earnings;
};


