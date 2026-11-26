
const db = require('../models');
const FileDBApi = require('./file');
const crypto = require('crypto');
const Utils = require('../utils');



const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class Driver_earningsDBApi {
    

    
    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const driver_earnings = await db.driver_earnings.create(
            {
                id: data.id || undefined,
        
        delivery_fee_amount: data.delivery_fee_amount
        ||
        null
            ,
            
        bonus_amount: data.bonus_amount
        ||
        null
            ,
            
        total_earning_amount: data.total_earning_amount
        ||
        null
            ,
            
        earned_at: data.earned_at
        ||
        null
            ,
            
        status: data.status
        ||
        null
            ,
            
            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        
        await driver_earnings.setDriver( data.driver || null, {
            transaction,
        });
        
        await driver_earnings.setOrder( data.order || null, {
            transaction,
        });
        

        

        

        return driver_earnings;
    }
    

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const driver_earningsData = data.map((item, index) => ({
                id: item.id || undefined,
                
                delivery_fee_amount: item.delivery_fee_amount
            ||
            null
            ,
            
                bonus_amount: item.bonus_amount
            ||
            null
            ,
            
                total_earning_amount: item.total_earning_amount
            ||
            null
            ,
            
                earned_at: item.earned_at
            ||
            null
            ,
            
                status: item.status
            ||
            null
            ,
            
            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const driver_earnings = await db.driver_earnings.bulkCreate(driver_earningsData, { transaction });

        // For each item created, replace relation files
        

        return driver_earnings;
    }

    static async update(id, data,  options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;
        

        const driver_earnings = await db.driver_earnings.findByPk(id, {}, {transaction});


        

        const updatePayload = {};
        
        if (data.delivery_fee_amount !== undefined) updatePayload.delivery_fee_amount = data.delivery_fee_amount;
        
        
        if (data.bonus_amount !== undefined) updatePayload.bonus_amount = data.bonus_amount;
        
        
        if (data.total_earning_amount !== undefined) updatePayload.total_earning_amount = data.total_earning_amount;
        
        
        if (data.earned_at !== undefined) updatePayload.earned_at = data.earned_at;
        
        
        if (data.status !== undefined) updatePayload.status = data.status;
        
        
        updatePayload.updatedById = currentUser.id;

        await driver_earnings.update(updatePayload, {transaction});

        
        
        if (data.driver !== undefined) {
            await driver_earnings.setDriver(
              
              data.driver,
              
              { transaction }
            );
        }
        
        if (data.order !== undefined) {
            await driver_earnings.setOrder(
              
              data.order,
              
              { transaction }
            );
        }
        

        
        

        

        return driver_earnings;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const driver_earnings = await db.driver_earnings.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of driver_earnings) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of driver_earnings) {
                await record.destroy({transaction});
            }
        });


        return driver_earnings;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const driver_earnings = await db.driver_earnings.findByPk(id, options);

        await driver_earnings.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await driver_earnings.destroy({
            transaction
        });

        return driver_earnings;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const driver_earnings = await db.driver_earnings.findOne(
            { where },
            { transaction },
        );

        if (!driver_earnings) {
            return driver_earnings;
        }

        const output = driver_earnings.get({plain: true});

        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        
        output.driver = await driver_earnings.getDriver({
            transaction
        });
        
        
        output.order = await driver_earnings.getOrder({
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
        model: db.drivers,
        as: 'driver',
        
        where: filter.driver ? {
          [Op.or]: [
            { id: { [Op.in]: filter.driver.split('|').map(term => Utils.uuid(term)) } },
            {
              vehicle_plate: {
                [Op.or]: filter.driver.split('|').map(term => ({ [Op.iLike]: `%${term}%` }))
              }
            },
          ]
        } : {},
        
      },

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



    ];

        if (filter) {
            if (filter.id) {
                where = {
                    ...where,
                    ['id']: Utils.uuid(filter.id),
                };
            }

            

            
            

            
            if (filter.delivery_fee_amountRange) {
                const [start, end] = filter.delivery_fee_amountRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    delivery_fee_amount: {
                    ...where.delivery_fee_amount,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    delivery_fee_amount: {
                    ...where.delivery_fee_amount,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.bonus_amountRange) {
                const [start, end] = filter.bonus_amountRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    bonus_amount: {
                    ...where.bonus_amount,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    bonus_amount: {
                    ...where.bonus_amount,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.total_earning_amountRange) {
                const [start, end] = filter.total_earning_amountRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    total_earning_amount: {
                    ...where.total_earning_amount,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    total_earning_amount: {
                    ...where.total_earning_amount,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.earned_atRange) {
                const [start, end] = filter.earned_atRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    earned_at: {
                    ...where.earned_at,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    earned_at: {
                    ...where.earned_at,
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

            
            if (filter.status) {
                where = {
                    ...where,
                status: filter.status,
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
            const { rows, count } = await db.driver_earnings.findAndCountAll(queryOptions);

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
                        'driver_earnings',
                        'status',
                        query,
                    ),
                ],
            };
        }

        const records = await db.driver_earnings.findAll({
            attributes: [ 'id', 'status' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['status', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.status,
        }));
    }

    
};

