const db = require('../db/models');
const ValidationError = require('./notifications/errors/validation');

const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

/**
 * @param {string} permission
 * @param {object} currentUser
 */
async function checkPermissions(permission, currentUser) {

  if (!currentUser) {
    throw new ValidationError('auth.unauthorized');
  }

  const userPermission = currentUser.custom_permissions.find(
    (cp) => cp.name === permission,
  );

  if (userPermission) {
    return true;
  }

  try {
    if (!currentUser.app_role) {
      throw new ValidationError('auth.forbidden');
    }

    const permissions = await currentUser.app_role.getPermissions();

    return !!permissions.find((p) => p.name === permission);
  } catch (e) {
    throw e;
  }
}

module.exports = class SearchService {
  static async search(searchQuery, currentUser ) {
    try {
      if (!searchQuery) {
        throw new ValidationError('iam.errors.searchQueryRequired');
      }
      const tableColumns = {
        
          
          

          
            "users": [
              
                "firstName",
              
                "lastName",
              
                "phoneNumber",
              
                "email",
              
            ],
          
        
          
          
          
          

          
            "customer_addresses": [
              
                "label",
              
                "recipient_name",
              
                "phone",
              
                "address_line",
              
                "landmark",
              
            ],
          
        
          
          

          
            "restaurants": [
              
                "name",
              
                "name_ar",
              
                "description",
              
                "description_ar",
              
                "phone",
              
                "address_text",
              
            ],
          
        
          
          

          
            "restaurant_opening_hours": [
              
                "opens_at",
              
                "closes_at",
              
            ],
          
        
          
          

          
            "food_categories": [
              
                "name",
              
                "name_ar",
              
            ],
          
        
          
          

          
            "menu_items": [
              
                "name",
              
                "name_ar",
              
                "description",
              
                "description_ar",
              
            ],
          
        
          
          

          
        
          
          

          
            "cart_items": [
              
                "special_instructions",
              
            ],
          
        
          
          

          
            "drivers": [
              
                "vehicle_type",
              
                "vehicle_plate",
              
            ],
          
        
          
          

          
            "orders": [
              
                "order_number",
              
                "customer_note",
              
            ],
          
        
          
          

          
            "order_items": [
              
                "item_name_snapshot",
              
                "special_instructions",
              
            ],
          
        
          
          

          
            "order_status_events": [
              
                "note",
              
            ],
          
        
          
          

          
            "reviews": [
              
                "comment",
              
            ],
          
        
          
          

          
        
          
          

          
        
          
          

          
            "platform_fees": [
              
                "name",
              
            ],
          
        
      };
      const columnsInt = {
        
          
          
          
        
          
          
          
          
          
            "customer_addresses": [
              
                "latitude",
              
                "longitude",
              
            ],
          
        
          
          
          
            "restaurants": [
              
                "latitude",
              
                "longitude",
              
                "avg_prep_time_min",
              
                "min_order_amount",
              
                "delivery_fee_base",
              
                "commission_rate",
              
                "rating_avg",
              
                "rating_count",
              
            ],
          
        
          
          
          
        
          
          
          
            "food_categories": [
              
                "sort_order",
              
            ],
          
        
          
          
          
            "menu_items": [
              
                "price",
              
                "prep_time_min",
              
                "sort_order",
              
            ],
          
        
          
          
          
            "carts": [
              
                "subtotal_amount",
              
                "delivery_fee",
              
                "total_amount",
              
            ],
          
        
          
          
          
            "cart_items": [
              
                "quantity",
              
                "unit_price",
              
                "line_total",
              
            ],
          
        
          
          
          
            "drivers": [
              
                "current_latitude",
              
                "current_longitude",
              
                "rating_avg",
              
                "rating_count",
              
            ],
          
        
          
          
          
            "orders": [
              
                "subtotal_amount",
              
                "delivery_fee",
              
                "commission_amount",
              
                "total_amount",
              
                "estimated_prep_time_min",
              
            ],
          
        
          
          
          
            "order_items": [
              
                "unit_price",
              
                "quantity",
              
                "line_total",
              
            ],
          
        
          
          
          
        
          
          
          
            "reviews": [
              
                "rating",
              
            ],
          
        
          
          
          
            "restaurant_payouts": [
              
                "gross_sales_amount",
              
                "commission_amount",
              
                "net_payout_amount",
              
            ],
          
        
          
          
          
            "driver_earnings": [
              
                "delivery_fee_amount",
              
                "bonus_amount",
              
                "total_earning_amount",
              
            ],
          
        
          
          
          
            "platform_fees": [
              
                "amount",
              
            ],
          
        
      };

      let allFoundRecords = [];

      for (const tableName in tableColumns) {
        if (tableColumns.hasOwnProperty(tableName)) {
          const attributesToSearch = tableColumns[tableName];
          const attributesIntToSearch = columnsInt[tableName] || [];
          const whereCondition = {
            [Op.or]: [
              ...attributesToSearch.map(attribute => ({
                [attribute]: {
                  [Op.iLike] : `%${searchQuery}%`,
                },
              })),
              ...attributesIntToSearch.map(attribute => (
                Sequelize.where(
                  Sequelize.cast(Sequelize.col(`${tableName}.${attribute}`), 'varchar'),
                  { [Op.iLike]: `%${searchQuery}%` }
                )
              )),
            ],
          };

          

          const hasPermission = await checkPermissions(`READ_${tableName.toUpperCase()}`, currentUser);
          if (!hasPermission) {
            continue;
          }

          const foundRecords = await db[tableName].findAll({
            where: whereCondition,
            attributes: [...tableColumns[tableName], 'id', ...attributesIntToSearch],
          });
      
          const modifiedRecords = foundRecords.map((record) => {
            const matchAttribute = [];
 
            for (const attribute of attributesToSearch) {
              if (record[attribute]?.toLowerCase()?.includes(searchQuery.toLowerCase())) {
                matchAttribute.push(attribute);
              }
            }

            for (const attribute of attributesIntToSearch) {
              const castedValue = String(record[attribute]);
              if (castedValue && castedValue.toLowerCase().includes(searchQuery.toLowerCase())) {
                matchAttribute.push(attribute);
              }
            }
      
            return {
              ...record.get(),
              matchAttribute,
              tableName,
            };
          });

          allFoundRecords = allFoundRecords.concat(modifiedRecords);
        }
      }

      return allFoundRecords;
    } catch (error) {
      throw error;
    }
  }
}