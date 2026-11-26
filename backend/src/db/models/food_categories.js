const config = require('../../config');
const providers = config.providers;
const crypto = require('crypto');
const bcrypt = require('bcrypt');
const moment = require('moment');

module.exports = function(sequelize, DataTypes) {
  const food_categories = sequelize.define(
    'food_categories',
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

sort_order: {
        type: DataTypes.INTEGER,
      
      

      },

is_active: {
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

  food_categories.associate = (db) => {


/// loop through entities and it's fields, and if ref === current e[name] and create relation has many on parent entity









    db.food_categories.hasMany(db.menu_items, {
      as: 'menu_items_category',
      foreignKey: {
          name: 'categoryId',
      },
      constraints: false,
    });













//end loop





    db.food_categories.hasMany(db.file, {
      as: 'image',
      foreignKey: 'belongsToId',
      constraints: false,
      scope: {
        belongsTo: db.food_categories.getTableName(),
        belongsToColumn: 'image',
      },
    });


    db.food_categories.belongsTo(db.users, {
      as: 'createdBy',
    });

    db.food_categories.belongsTo(db.users, {
      as: 'updatedBy',
    });
  };



  return food_categories;
};


