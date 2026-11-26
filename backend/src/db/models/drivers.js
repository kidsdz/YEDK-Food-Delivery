const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const drivers = sequelize.define(
    'drivers',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

status: {
        type: DataTypes.ENUM,
      
      

        values: [

"pending_verification",


"active",


"suspended"

        ],

      },

availability: {
        type: DataTypes.ENUM,
      
      

        values: [

"online",


"offline"

        ],

      },

vehicle_type: {
        type: DataTypes.TEXT,
      
      

      },

vehicle_plate: {
        type: DataTypes.TEXT,
      
      

      },

current_latitude: {
        type: DataTypes.DECIMAL,
      
      

      },

current_longitude: {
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

  drivers.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity













    db.drivers.hasMany(db.orders, {
      as: 'orders_driver',
      foreignKey: {
          name: 'driverId',
      },
      constraints: false,
    });






    db.drivers.hasMany(db.driver_earnings, {
      as: 'driver_earnings_driver',
      foreignKey: {
          name: 'driverId',
      },
      constraints: false,
    });




//end loop



    db.drivers.belongsTo(db.users, {
      as: 'user',
      foreignKey: {
        name: 'userId',
      },
      constraints: false,
    });



    db.drivers.hasMany(db.file, {
      as: 'verification_documents',
      foreignKey: 'belongsToId',
      constraints: false,
      scope: {
        belongsTo: db.drivers.getTableName(),
        belongsToColumn: 'verification_documents',
      },
    });


    db.drivers.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.drivers.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return drivers;
};


