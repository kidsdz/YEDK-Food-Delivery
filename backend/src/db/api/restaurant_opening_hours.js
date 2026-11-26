
const db = require('../models');
const FileDBApi = require('./file');
const crypto = require('crypto');
const Utils = require('../utils');



const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class Restaurant_opening_hoursDBApi {
    

    
    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const restaurant_opening_hours = await db.restaurant_opening_hours.create(
            {
                id: data.id || undefined,
        
        day_of_week: data.day_of_week
        ||
        null
            ,
            
        opens_at: data.opens_at
        ||
        null
            ,
            
        closes_at: data.closes_at
        ||
        null
            ,
            
        is_closed: data.is_closed
        ||
        false
        
            ,
            
            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        
        await restaurant_opening_hours.setRestaurant( data.restaurant || null, {
            transaction,
        });
        

        

        

        return restaurant_opening_hours;
    }
    

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const restaurant_opening_hoursData = data.map((item, index) => ({
                id: item.id || undefined,
                
                day_of_week: item.day_of_week
            ||
            null
            ,
            
                opens_at: item.opens_at
            ||
            null
            ,
            
                closes_at: item.closes_at
            ||
            null
            ,
            
                is_closed: item.is_closed
            ||
            false
        
            ,
            
            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const restaurant_opening_hours = await db.restaurant_opening_hours.bulkCreate(restaurant_opening_hoursData, { transaction });

        // For each item created, replace relation files
        

        return restaurant_opening_hours;
    }

    static async update(id, data,  options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;
        

        const restaurant_opening_hours = await db.restaurant_opening_hours.findByPk(id, {}, {transaction});


        

        const updatePayload = {};
        
        if (data.day_of_week !== undefined) updatePayload.day_of_week = data.day_of_week;
        
        
        if (data.opens_at !== undefined) updatePayload.opens_at = data.opens_at;
        
        
        if (data.closes_at !== undefined) updatePayload.closes_at = data.closes_at;
        
        
        if (data.is_closed !== undefined) updatePayload.is_closed = data.is_closed;
        
        
        updatePayload.updatedById = currentUser.id;

        await restaurant_opening_hours.update(updatePayload, {transaction});

        
        
        if (data.restaurant !== undefined) {
            await restaurant_opening_hours.setRestaurant(
              
              data.restaurant,
              
              { transaction }
            );
        }
        

        
        

        

        return restaurant_opening_hours;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const restaurant_opening_hours = await db.restaurant_opening_hours.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of restaurant_opening_hours) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of restaurant_opening_hours) {
                await record.destroy({transaction});
            }
        });


        return restaurant_opening_hours;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const restaurant_opening_hours = await db.restaurant_opening_hours.findByPk(id, options);

        await restaurant_opening_hours.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await restaurant_opening_hours.destroy({
            transaction
        });

        return restaurant_opening_hours;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const restaurant_opening_hours = await db.restaurant_opening_hours.findOne(
            { where },
            { transaction },
        );

        if (!restaurant_opening_hours) {
            return restaurant_opening_hours;
        }

        const output = restaurant_opening_hours.get({plain: true});

        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        output.restaurant = await restaurant_opening_hours.getRestaurant({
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
        model: db.restaurants,
        as: 'restaurant',
        
        where: filter.restaurant ? {
          [Op.or]: [
            { id: { [Op.in]: filter.restaurant.split('|').map(term => Utils.uuid(term)) } },
            {
              name: {
                [Op.or]: filter.restaurant.split('|').map(term => ({ [Op.iLike]: `%${term}%` }))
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

            
            if (filter.opens_at) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurant_opening_hours',
                        'opens_at',
                        filter.opens_at,
                    ),
                };
            }
            
            if (filter.closes_at) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurant_opening_hours',
                        'closes_at',
                        filter.closes_at,
                    ),
                };
            }
            

            
            

            

            if (filter.active !== undefined) {
                where = {
                    ...where,
                    active: filter.active === true || filter.active === 'true'
                };
            }

            
            if (filter.day_of_week) {
                where = {
                    ...where,
                day_of_week: filter.day_of_week,
            };
            }
            
            if (filter.is_closed) {
                where = {
                    ...where,
                is_closed: filter.is_closed,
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
            const { rows, count } = await db.restaurant_opening_hours.findAndCountAll(queryOptions);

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
                        'restaurant_opening_hours',
                        'opens_at',
                        query,
                    ),
                ],
            };
        }

        const records = await db.restaurant_opening_hours.findAll({
            attributes: [ 'id', 'opens_at' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['opens_at', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.opens_at,
        }));
    }

    
};

