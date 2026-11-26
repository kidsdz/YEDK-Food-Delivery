
const db = require('../models');
const FileDBApi = require('./file');
const crypto = require('crypto');
const Utils = require('../utils');



const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class DriversDBApi {
    

    
    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const drivers = await db.drivers.create(
            {
                id: data.id || undefined,
        
        status: data.status
        ||
        null
            ,
            
        availability: data.availability
        ||
        null
            ,
            
        vehicle_type: data.vehicle_type
        ||
        null
            ,
            
        vehicle_plate: data.vehicle_plate
        ||
        null
            ,
            
        current_latitude: data.current_latitude
        ||
        null
            ,
            
        current_longitude: data.current_longitude
        ||
        null
            ,
            
        rating_avg: data.rating_avg
        ||
        null
            ,
            
        rating_count: data.rating_count
        ||
        null
            ,
            
            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        
        await drivers.setUser( data.user || null, {
            transaction,
        });
        

        

        
        await FileDBApi.replaceRelationFiles(
            {
                belongsTo: db.drivers.getTableName(),
                belongsToColumn: 'verification_documents',
                belongsToId: drivers.id,
            },
            data.verification_documents,
            options,
        );
        

        return drivers;
    }
    

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const driversData = data.map((item, index) => ({
                id: item.id || undefined,
                
                status: item.status
            ||
            null
            ,
            
                availability: item.availability
            ||
            null
            ,
            
                vehicle_type: item.vehicle_type
            ||
            null
            ,
            
                vehicle_plate: item.vehicle_plate
            ||
            null
            ,
            
                current_latitude: item.current_latitude
            ||
            null
            ,
            
                current_longitude: item.current_longitude
            ||
            null
            ,
            
                rating_avg: item.rating_avg
            ||
            null
            ,
            
                rating_count: item.rating_count
            ||
            null
            ,
            
            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const drivers = await db.drivers.bulkCreate(driversData, { transaction });

        // For each item created, replace relation files
        
        for (let i = 0; i < drivers.length; i++) {
            await FileDBApi.replaceRelationFiles(
                {
                    belongsTo: db.drivers.getTableName(),
                    belongsToColumn: 'verification_documents',
                    belongsToId: drivers[i].id,
                },
                data[i].verification_documents,
                options,
            );
        }
        

        return drivers;
    }

    static async update(id, data,  options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;
        

        const drivers = await db.drivers.findByPk(id, {}, {transaction});


        

        const updatePayload = {};
        
        if (data.status !== undefined) updatePayload.status = data.status;
        
        
        if (data.availability !== undefined) updatePayload.availability = data.availability;
        
        
        if (data.vehicle_type !== undefined) updatePayload.vehicle_type = data.vehicle_type;
        
        
        if (data.vehicle_plate !== undefined) updatePayload.vehicle_plate = data.vehicle_plate;
        
        
        if (data.current_latitude !== undefined) updatePayload.current_latitude = data.current_latitude;
        
        
        if (data.current_longitude !== undefined) updatePayload.current_longitude = data.current_longitude;
        
        
        if (data.rating_avg !== undefined) updatePayload.rating_avg = data.rating_avg;
        
        
        if (data.rating_count !== undefined) updatePayload.rating_count = data.rating_count;
        
        
        updatePayload.updatedById = currentUser.id;

        await drivers.update(updatePayload, {transaction});

        
        
        if (data.user !== undefined) {
            await drivers.setUser(
              
              data.user,
              
              { transaction }
            );
        }
        

        
        

        
        await FileDBApi.replaceRelationFiles(
            {
                belongsTo: db.drivers.getTableName(),
                belongsToColumn: 'verification_documents',
                belongsToId: drivers.id,
            },
            data.verification_documents,
            options,
        );
        

        return drivers;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const drivers = await db.drivers.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of drivers) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of drivers) {
                await record.destroy({transaction});
            }
        });


        return drivers;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const drivers = await db.drivers.findByPk(id, options);

        await drivers.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await drivers.destroy({
            transaction
        });

        return drivers;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const drivers = await db.drivers.findOne(
            { where },
            { transaction },
        );

        if (!drivers) {
            return drivers;
        }

        const output = drivers.get({plain: true});

        
        
        
        
        
        
        
        
        
        
        
        
        output.orders_driver = await drivers.getOrders_driver({
            transaction
        });
        
        
        
        
        
        
        output.driver_earnings_driver = await drivers.getDriver_earnings_driver({
            transaction
        });
        
        
        
        
        output.user = await drivers.getUser({
            transaction
        });
        
        
        output.verification_documents = await drivers.getVerification_documents({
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
        model: db.users,
        as: 'user',
        
        where: filter.user ? {
          [Op.or]: [
            { id: { [Op.in]: filter.user.split('|').map(term => Utils.uuid(term)) } },
            {
              firstName: {
                [Op.or]: filter.user.split('|').map(term => ({ [Op.iLike]: `%${term}%` }))
              }
            },
          ]
        } : {},
        
      },



      {
        model: db.file,
        as: 'verification_documents',
      },

    ];

        if (filter) {
            if (filter.id) {
                where = {
                    ...where,
                    ['id']: Utils.uuid(filter.id),
                };
            }

            
            if (filter.vehicle_type) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'drivers',
                        'vehicle_type',
                        filter.vehicle_type,
                    ),
                };
            }
            
            if (filter.vehicle_plate) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'drivers',
                        'vehicle_plate',
                        filter.vehicle_plate,
                    ),
                };
            }
            

            
            

            
            if (filter.current_latitudeRange) {
                const [start, end] = filter.current_latitudeRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    current_latitude: {
                    ...where.current_latitude,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    current_latitude: {
                    ...where.current_latitude,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.current_longitudeRange) {
                const [start, end] = filter.current_longitudeRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    current_longitude: {
                    ...where.current_longitude,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    current_longitude: {
                    ...where.current_longitude,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.rating_avgRange) {
                const [start, end] = filter.rating_avgRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    rating_avg: {
                    ...where.rating_avg,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    rating_avg: {
                    ...where.rating_avg,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.rating_countRange) {
                const [start, end] = filter.rating_countRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    rating_count: {
                    ...where.rating_count,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    rating_count: {
                    ...where.rating_count,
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
            
            if (filter.availability) {
                where = {
                    ...where,
                availability: filter.availability,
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
            const { rows, count } = await db.drivers.findAndCountAll(queryOptions);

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
                        'drivers',
                        'vehicle_plate',
                        query,
                    ),
                ],
            };
        }

        const records = await db.drivers.findAll({
            attributes: [ 'id', 'vehicle_plate' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['vehicle_plate', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.vehicle_plate,
        }));
    }

    
};

