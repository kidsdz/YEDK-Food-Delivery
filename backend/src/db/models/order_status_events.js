const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const order_status_events = sequelize.define(
    'order_status_events',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

status: {
        type: DataTypes.ENUM,
      
      

        values: [

"placed",


"restaurant_accepted",


"restaurant_rejected",


"preparing",


"ready_for_pickup",


"picked_up",


"on_the_way",


"delivered",


"canceled"

        ],

      },

event_at: {
        type: DataTypes.DATE,
      
      

      },

note: {
        type: DataTypes.TEXT,
      
      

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

  order_status_events.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity





















//end loop



    db.order_status_events.belongsTo(db.orders, {
      as: 'order',
      foreignKey: {
        name: 'orderId',
      },
      constraints: false,
    });

    db.order_status_events.belongsTo(db.users, {
      as: 'updated_by',
      foreignKey: {
        name: 'updated_byId',
      },
      constraints: false,
    });




    db.order_status_events.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.order_status_events.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return order_status_events;
};


