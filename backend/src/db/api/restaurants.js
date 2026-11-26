
const db = require('../models');
const FileDBApi = require('./file');
const crypto = require('crypto');
const Utils = require('../utils');



const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class RestaurantsDBApi {
    

    
    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const restaurants = await db.restaurants.create(
            {
                id: data.id || undefined,
        
        name: data.name
        ||
        null
            ,
            
        name_ar: data.name_ar
        ||
        null
            ,
            
        description: data.description
        ||
        null
            ,
            
        description_ar: data.description_ar
        ||
        null
            ,
            
        phone: data.phone
        ||
        null
            ,
            
        address_text: data.address_text
        ||
        null
            ,
            
        latitude: data.latitude
        ||
        null
            ,
            
        longitude: data.longitude
        ||
        null
            ,
            
        status: data.status
        ||
        null
            ,
            
        is_open_now: data.is_open_now
        ||
        false
        
            ,
            
        avg_prep_time_min: data.avg_prep_time_min
        ||
        null
            ,
            
        min_order_amount: data.min_order_amount
        ||
        null
            ,
            
        delivery_fee_base: data.delivery_fee_base
        ||
        null
            ,
            
        commission_rate: data.commission_rate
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

        
        await restaurants.setOwner( data.owner || null, {
            transaction,
        });
        

        

        
        await FileDBApi.replaceRelationFiles(
            {
                belongsTo: db.restaurants.getTableName(),
                belongsToColumn: 'logo',
                belongsToId: restaurants.id,
            },
            data.logo,
            options,
        );
        
        await FileDBApi.replaceRelationFiles(
            {
                belongsTo: db.restaurants.getTableName(),
                belongsToColumn: 'cover_photos',
                belongsToId: restaurants.id,
            },
            data.cover_photos,
            options,
        );
        

        return restaurants;
    }
    

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const restaurantsData = data.map((item, index) => ({
                id: item.id || undefined,
                
                name: item.name
            ||
            null
            ,
            
                name_ar: item.name_ar
            ||
            null
            ,
            
                description: item.description
            ||
            null
            ,
            
                description_ar: item.description_ar
            ||
            null
            ,
            
                phone: item.phone
            ||
            null
            ,
            
                address_text: item.address_text
            ||
            null
            ,
            
                latitude: item.latitude
            ||
            null
            ,
            
                longitude: item.longitude
            ||
            null
            ,
            
                status: item.status
            ||
            null
            ,
            
                is_open_now: item.is_open_now
            ||
            false
        
            ,
            
                avg_prep_time_min: item.avg_prep_time_min
            ||
            null
            ,
            
                min_order_amount: item.min_order_amount
            ||
            null
            ,
            
                delivery_fee_base: item.delivery_fee_base
            ||
            null
            ,
            
                commission_rate: item.commission_rate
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
        const restaurants = await db.restaurants.bulkCreate(restaurantsData, { transaction });

        // For each item created, replace relation files
        
        for (let i = 0; i < restaurants.length; i++) {
            await FileDBApi.replaceRelationFiles(
                {
                    belongsTo: db.restaurants.getTableName(),
                    belongsToColumn: 'logo',
                    belongsToId: restaurants[i].id,
                },
                data[i].logo,
                options,
            );
        }
        
        for (let i = 0; i < restaurants.length; i++) {
            await FileDBApi.replaceRelationFiles(
                {
                    belongsTo: db.restaurants.getTableName(),
                    belongsToColumn: 'cover_photos',
                    belongsToId: restaurants[i].id,
                },
                data[i].cover_photos,
                options,
            );
        }
        

        return restaurants;
    }

    static async update(id, data,  options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;
        

        const restaurants = await db.restaurants.findByPk(id, {}, {transaction});


        

        const updatePayload = {};
        
        if (data.name !== undefined) updatePayload.name = data.name;
        
        
        if (data.name_ar !== undefined) updatePayload.name_ar = data.name_ar;
        
        
        if (data.description !== undefined) updatePayload.description = data.description;
        
        
        if (data.description_ar !== undefined) updatePayload.description_ar = data.description_ar;
        
        
        if (data.phone !== undefined) updatePayload.phone = data.phone;
        
        
        if (data.address_text !== undefined) updatePayload.address_text = data.address_text;
        
        
        if (data.latitude !== undefined) updatePayload.latitude = data.latitude;
        
        
        if (data.longitude !== undefined) updatePayload.longitude = data.longitude;
        
        
        if (data.status !== undefined) updatePayload.status = data.status;
        
        
        if (data.is_open_now !== undefined) updatePayload.is_open_now = data.is_open_now;
        
        
        if (data.avg_prep_time_min !== undefined) updatePayload.avg_prep_time_min = data.avg_prep_time_min;
        
        
        if (data.min_order_amount !== undefined) updatePayload.min_order_amount = data.min_order_amount;
        
        
        if (data.delivery_fee_base !== undefined) updatePayload.delivery_fee_base = data.delivery_fee_base;
        
        
        if (data.commission_rate !== undefined) updatePayload.commission_rate = data.commission_rate;
        
        
        if (data.rating_avg !== undefined) updatePayload.rating_avg = data.rating_avg;
        
        
        if (data.rating_count !== undefined) updatePayload.rating_count = data.rating_count;
        
        
        updatePayload.updatedById = currentUser.id;

        await restaurants.update(updatePayload, {transaction});

        
        
        if (data.owner !== undefined) {
            await restaurants.setOwner(
              
              data.owner,
              
              { transaction }
            );
        }
        

        
        

        
        await FileDBApi.replaceRelationFiles(
            {
                belongsTo: db.restaurants.getTableName(),
                belongsToColumn: 'logo',
                belongsToId: restaurants.id,
            },
            data.logo,
            options,
        );
        
        await FileDBApi.replaceRelationFiles(
            {
                belongsTo: db.restaurants.getTableName(),
                belongsToColumn: 'cover_photos',
                belongsToId: restaurants.id,
            },
            data.cover_photos,
            options,
        );
        

        return restaurants;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const restaurants = await db.restaurants.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of restaurants) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of restaurants) {
                await record.destroy({transaction});
            }
        });


        return restaurants;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const restaurants = await db.restaurants.findByPk(id, options);

        await restaurants.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await restaurants.destroy({
            transaction
        });

        return restaurants;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const restaurants = await db.restaurants.findOne(
            { where },
            { transaction },
        );

        if (!restaurants) {
            return restaurants;
        }

        const output = restaurants.get({plain: true});

        
        
        
        
        
        
        output.restaurant_opening_hours_restaurant = await restaurants.getRestaurant_opening_hours_restaurant({
            transaction
        });
        
        
        
        output.menu_items_restaurant = await restaurants.getMenu_items_restaurant({
            transaction
        });
        
        
        output.carts_restaurant = await restaurants.getCarts_restaurant({
            transaction
        });
        
        
        
        
        output.orders_restaurant = await restaurants.getOrders_restaurant({
            transaction
        });
        
        
        
        
        output.reviews_restaurant = await restaurants.getReviews_restaurant({
            transaction
        });
        
        
        output.restaurant_payouts_restaurant = await restaurants.getRestaurant_payouts_restaurant({
            transaction
        });
        
        
        
        
        
        output.logo = await restaurants.getLogo({
            transaction
        });
        
        
        output.cover_photos = await restaurants.getCover_photos({
            transaction
        });
        
        
        output.owner = await restaurants.getOwner({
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
        as: 'owner',
        
        where: filter.owner ? {
          [Op.or]: [
            { id: { [Op.in]: filter.owner.split('|').map(term => Utils.uuid(term)) } },
            {
              firstName: {
                [Op.or]: filter.owner.split('|').map(term => ({ [Op.iLike]: `%${term}%` }))
              }
            },
          ]
        } : {},
        
      },



      {
        model: db.file,
        as: 'logo',
      },

      {
        model: db.file,
        as: 'cover_photos',
      },

    ];

        if (filter) {
            if (filter.id) {
                where = {
                    ...where,
                    ['id']: Utils.uuid(filter.id),
                };
            }

            
            if (filter.name) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurants',
                        'name',
                        filter.name,
                    ),
                };
            }
            
            if (filter.name_ar) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurants',
                        'name_ar',
                        filter.name_ar,
                    ),
                };
            }
            
            if (filter.description) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurants',
                        'description',
                        filter.description,
                    ),
                };
            }
            
            if (filter.description_ar) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurants',
                        'description_ar',
                        filter.description_ar,
                    ),
                };
            }
            
            if (filter.phone) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurants',
                        'phone',
                        filter.phone,
                    ),
                };
            }
            
            if (filter.address_text) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'restaurants',
                        'address_text',
                        filter.address_text,
                    ),
                };
            }
            

            
            

            
            if (filter.latitudeRange) {
                const [start, end] = filter.latitudeRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    latitude: {
                    ...where.latitude,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    latitude: {
                    ...where.latitude,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.longitudeRange) {
                const [start, end] = filter.longitudeRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    longitude: {
                    ...where.longitude,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    longitude: {
                    ...where.longitude,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.avg_prep_time_minRange) {
                const [start, end] = filter.avg_prep_time_minRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    avg_prep_time_min: {
                    ...where.avg_prep_time_min,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    avg_prep_time_min: {
                    ...where.avg_prep_time_min,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.min_order_amountRange) {
                const [start, end] = filter.min_order_amountRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    min_order_amount: {
                    ...where.min_order_amount,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    min_order_amount: {
                    ...where.min_order_amount,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.delivery_fee_baseRange) {
                const [start, end] = filter.delivery_fee_baseRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    delivery_fee_base: {
                    ...where.delivery_fee_base,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    delivery_fee_base: {
                    ...where.delivery_fee_base,
                            [Op.lte]: end,
                    },
                };
                }
            }
            
            if (filter.commission_rateRange) {
                const [start, end] = filter.commission_rateRange;

                if (start !== undefined && start !== null && start !== '') {
                    where = {
                        ...where,
                    commission_rate: {
                    ...where.commission_rate,
                            [Op.gte]: start,
                    },
                };
                }

                if (end !== undefined && end !== null && end !== '') {
                    where = {
                        ...where,
                    commission_rate: {
                    ...where.commission_rate,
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
            
            if (filter.is_open_now) {
                where = {
                    ...where,
                is_open_now: filter.is_open_now,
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
            const { rows, count } = await db.restaurants.findAndCountAll(queryOptions);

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
                        'restaurants',
                        'name',
                        query,
                    ),
                ],
            };
        }

        const records = await db.restaurants.findAll({
            attributes: [ 'id', 'name' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['name', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.name,
        }));
    }

    
};

