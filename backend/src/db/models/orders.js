const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const orders = sequelize.define(
    'orders',
    {
      id: {
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4,
        primaryKey: true,
      },

order_number: {
        type: DataTypes.TEXT,
      
      

      },

order_status: {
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

payment_method: {
        type: DataTypes.ENUM,
      
      

        values: [

"cash_on_delivery"

        ],

      },

payment_status: {
        type: DataTypes.ENUM,
      
      

        values: [

"unpaid",


"paid"

        ],

      },

subtotal_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

delivery_fee: {
        type: DataTypes.DECIMAL,
      
      

      },

commission_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

total_amount: {
        type: DataTypes.DECIMAL,
      
      

      },

customer_note: {
        type: DataTypes.TEXT,
      
      

      },

estimated_prep_time_min: {
        type: DataTypes.INTEGER,
      
      

      },

placed_at: {
        type: DataTypes.DATE,
      
      

      },

accepted_at: {
        type: DataTypes.DATE,
      
      

      },

picked_up_at: {
        type: DataTypes.DATE,
      
      

      },

delivered_at: {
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

  orders.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity














    db.orders.hasMany(db.order_items, {
      as: 'order_items_order',
      foreignKey: {
          name: 'orderId',
      },
      constraints: false,
    });


    db.orders.hasMany(db.order_status_events, {
      as: 'order_status_events_order',
      foreignKey: {
          name: 'orderId',
      },
      constraints: false,
    });


    db.orders.hasMany(db.reviews, {
      as: 'reviews_order',
      foreignKey: {
          name: 'orderId',
      },
      constraints: false,
    });



    db.orders.hasMany(db.driver_earnings, {
      as: 'driver_earnings_order',
      foreignKey: {
          name: 'orderId',
      },
      constraints: false,
    });




//end loop



    db.orders.belongsTo(db.users, {
      as: 'customer',
      foreignKey: {
        name: 'customerId',
      },
      constraints: false,
    });

    db.orders.belongsTo(db.restaurants, {
      as: 'restaurant',
      foreignKey: {
        name: 'restaurantId',
      },
      constraints: false,
    });

    db.orders.belongsTo(db.drivers, {
      as: 'driver',
      foreignKey: {
        name: 'driverId',
      },
      constraints: false,
    });

    db.orders.belongsTo(db.customer_addresses, {
      as: 'delivery_address',
      foreignKey: {
        name: 'delivery_addressId',
      },
      constraints: false,
    });




    db.orders.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.orders.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return orders;
};


