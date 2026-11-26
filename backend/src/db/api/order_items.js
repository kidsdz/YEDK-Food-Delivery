
const db = require('../models');
const FileDBApi = require('./file');
const crypto = require('crypto');
const Utils = require('../utils');



const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class Order_itemsDBApi {
    

    
    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const order_items = await db.order_items.create(
            {
                id: data.id || undefined,
        
        item_name_snapshot: data.item_name_snapshot
        ||
        null
            ,
            
        unit_price: data.unit_price
        ||
        null
            ,
            
        quantity: data.quantity
        ||
        null
            ,
            
        line_total: data.line_total
        ||
        null
            ,
            
        special_instructions: data.special_instructions
        ||
        null
            ,
            
            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        
        await order_items.setOrder( data.order || null, {
            transaction,
        });
        
        await order_items.setMenu_item( data.menu_item || null, {
            transaction,
        });
        

        

        

        return order_items;
    }
    

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const order_itemsData = data.map((item, index) => ({
                id: item.id || undefined,
                
                item_name_snapshot: item.item_name_snapshot
            ||
            null
            ,
            
                unit_price: item.unit_price
            ||
            null
            ,
            
                quantity: item.quantity
            ||
            null
            ,
            
                line_total: item.line_total
            ||
            null
            ,
            
                special_instructions: item.special_instructions
            ||
            null
            ,
            
            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const order_items = await db.order_items.bulkCreate(order_itemsData, { transaction });

        // For each item created, replace relation files
        

        return order_items;
    }

    static async update(id, data,  options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;
        

        const order_items = await db.order_items.findByPk(id, {}, {transaction});


        

        const updatePayload = {};
        
        if (data.item_name_snapshot !== undefined) updatePayload.item_name_snapshot = data.item_name_snapshot;
        
        
        if (data.unit_price !== undefined) updatePayload.unit_price = data.unit_price;
        
        
        if (data.quantity !== undefined) updatePayload.quantity = data.quantity;
        
        
        if (data.line_total !== undefined) updatePayload.line_total = data.line_total;
        
        
        if (data.special_instructions !== undefined) updatePayload.special_instructions = data.special_instructions;
        
        
        updatePayload.updatedById = currentUser.id;

        await order_items.update(updatePayload, {transaction});

        
        
        if (data.order !== undefined) {
            await order_items.setOrder(
              
              data.order,
              
              { transaction }
            );
        }
        
        if (data.menu_item !== undefined) {
            await order_items.setMenu_item(
              
              data.menu_item,
              
              { transaction }
            );
        }
        

        
        

        

        return order_items;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const order_items = await db.order_items.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of order_items) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of order_items) {
                await record.destroy({transaction});
            }
        });


        return order_items;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const order_items = await db.order_items.findByPk(id, options);

        await order_items.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await order_items.destroy({
            transaction
        });

        return order_items;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const order_items = await db.order_items.findOne(
            { where },
            { transaction },
        );

        if (!order_items) {
            return order_items;
        }

        const output = order_items.get({plain: true});

        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        output.order = await order_items.getOrder({
            transaction
        });
        
        
        output.menu_item = await order_items.getMenu_item({
            transaction
        });
        
        

        return output;
    }

    static async findAll(
          filter,
           options
        ) {
        const limit = filter.limit || 0;
        let offset = 0;
        let where = {};
        const currentPage = +filter.page;

        

        

        offset = currentPage * limit;

        const orderBy = null;

    const transaction = (options && options.transaction) || undefined;

    let include = [

      {
        model: db.orders,
        as: 'order',
        
        where: filter.order ? {
          [Op.or]: [
            { id: { [Op.in]: filter.order.split('|').map(term => Utils.uuid(term)) } },
            {
              order_number: {
                [Op.or]: filter.order.split('|').map(term => ({ [Op.iLike]: `%${term}%` }))
              }
            },
          ]
        } : {},
        
      },

      {
        model: db.menu_items,
        as: 'menu_item',
        
        where: filter.menu_item ? {
          [Op.or]: [
            { id: { [Op.in]: filter.menu_item.split('|').map(term => Utils.uuid(term)) } },
            {
              name: {
                [Op.or]: filter.menu_item.split('|').map(term => ({ [Op.iLike]: `%${term}%` }))
              }
            },
          ]
        } : {},
        
      },



    ];

        if (filter) {
            if (filter.id) {
                where = {
                    ...where,
                    ['id']: Utils.uuid(filter.id),
                };
            }

            
            if (filter.item_name_snapshot) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'order_items',
                        'item_name_snapshot',
                        filter.item_name_snapshot,
                    ),
                };
            }
            
            if (filter.special_instructions) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'order_items',
                        'special_instructions',
                        filter.special_instructions,
                    ),
                };
            }
            

            
            

            
            if (filter.unit_priceRange) {
                const [start, end] = filter.unit_priceRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    unit_price: {
                    ...where.unit_price,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    unit_price: {
                    ...where.unit_price,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.quantityRange) {
                const [start, end] = filter.quantityRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    quantity: {
                    ...where.quantity,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    quantity: {
                    ...where.quantity,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.line_totalRange) {
                const [start, end] = filter.line_totalRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    line_total: {
                    ...where.line_total,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    line_total: {
                    ...where.line_total,
                            [Op.lte]: end,
                    },
                };
                }
            }
            

            if (filter.active !== undefined) {
                where = {
                    ...where,
                    active: filter.active === true || filter.active === 'true'
                };
            }

            


      

      



            if (filter.createdAtRange) {
                const [start, end] = filter.createdAtRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                        ['createdAt']: {
                            ...where.createdAt,
                            [Op.gte]: start,
                        },
                    };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                        ['createdAt']: {
                            ...where.createdAt,
                            [Op.lte]: end,
                        },
                    };
                }
            }
        }
        

        

        const queryOptions = {
            where,
            include,
            distinct: true,
            order: filter.field && filter.sort
                ? [[filter.field, filter.sort]]
                : [['createdAt', 'desc']],
            transaction: options?.transaction,
            logging: console.log
        };

        if (!options?.countOnly) {
            queryOptions.limit = limit ? Number(limit) : undefined;
            queryOptions.offset = offset ? Number(offset) : undefined;
        }

        try {
            const { rows, count } = await db.order_items.findAndCountAll(queryOptions);

            return {
                rows: options?.countOnly ? [] : rows,
                count: count
            };
        } catch (error) {
            console.error('Error executing query:', error);
            throw error;
        }
    }

    static async findAllAutocomplete(query, limit, offset, ) {
        let where = {};
        
        

        if (query) {
            where = {
                [Op.or]: [
                    { ['id']: Utils.uuid(query) },
                    Utils.ilike(
                        'order_items',
                        'item_name_snapshot',
                        query,
                    ),
                ],
            };
        }

        const records = await db.order_items.findAll({
            attributes: [ 'id', 'item_name_snapshot' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['item_name_snapshot', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.item_name_snapshot,
        }));
    }

    
};

