
const db = require('../models');
const FileDBApi = require('./file');
const crypto = require('crypto');
const Utils = require('../utils');



const Sequelize = db.Sequelize;
const Op = Sequelize.Op;

module.exports = class Customer_addressesDBApi {
    

    
    static async create(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const customer_addresses = await db.customer_addresses.create(
            {
                id: data.id || undefined,
        
        label: data.label
        ||
        null
            ,
            
        recipient_name: data.recipient_name
        ||
        null
            ,
            
        phone: data.phone
        ||
        null
            ,
            
        address_line: data.address_line
        ||
        null
            ,
            
        landmark: data.landmark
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
            
        is_default: data.is_default
        ||
        false
        
            ,
            
            importHash: data.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
    },
        { transaction },
    );

        
        await customer_addresses.setCustomer( data.customer || null, {
            transaction,
        });
        

        

        

        return customer_addresses;
    }
    

    static async bulkImport(data, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        // Prepare data - wrapping individual data transformations in a map() method
        const customer_addressesData = data.map((item, index) => ({
                id: item.id || undefined,
                
                label: item.label
            ||
            null
            ,
            
                recipient_name: item.recipient_name
            ||
            null
            ,
            
                phone: item.phone
            ||
            null
            ,
            
                address_line: item.address_line
            ||
            null
            ,
            
                landmark: item.landmark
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
            
                is_default: item.is_default
            ||
            false
        
            ,
            
            importHash: item.importHash || null,
            createdById: currentUser.id,
            updatedById: currentUser.id,
            createdAt: new Date(Date.now() + index * 1000),
    }));

        // Bulk create items
        const customer_addresses = await db.customer_addresses.bulkCreate(customer_addressesData, { transaction });

        // For each item created, replace relation files
        

        return customer_addresses;
    }

    static async update(id, data,  options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;
        

        const customer_addresses = await db.customer_addresses.findByPk(id, {}, {transaction});


        

        const updatePayload = {};
        
        if (data.label !== undefined) updatePayload.label = data.label;
        
        
        if (data.recipient_name !== undefined) updatePayload.recipient_name = data.recipient_name;
        
        
        if (data.phone !== undefined) updatePayload.phone = data.phone;
        
        
        if (data.address_line !== undefined) updatePayload.address_line = data.address_line;
        
        
        if (data.landmark !== undefined) updatePayload.landmark = data.landmark;
        
        
        if (data.latitude !== undefined) updatePayload.latitude = data.latitude;
        
        
        if (data.longitude !== undefined) updatePayload.longitude = data.longitude;
        
        
        if (data.is_default !== undefined) updatePayload.is_default = data.is_default;
        
        
        updatePayload.updatedById = currentUser.id;

        await customer_addresses.update(updatePayload, {transaction});

        
        
        if (data.customer !== undefined) {
            await customer_addresses.setCustomer(
              
              data.customer,
              
              { transaction }
            );
        }
        

        
        

        

        return customer_addresses;
    }

    static async deleteByIds(ids, options) {
        const currentUser = (options && options.currentUser) || { id: null };
        const transaction = (options && options.transaction) || undefined;

        const customer_addresses = await db.customer_addresses.findAll({
            where: {
                id: {
                    [Op.in]: ids,
                },
            },
            transaction,
        });

        await db.sequelize.transaction(async (transaction) => {
            for (const record of customer_addresses) {
                await record.update(
                    {deletedBy: currentUser.id},
                    {transaction}
                );
            }
            for (const record of customer_addresses) {
                await record.destroy({transaction});
            }
        });


        return customer_addresses;
    }

    static async remove(id, options) {
        const currentUser = (options && options.currentUser) || {id: null};
        const transaction = (options && options.transaction) || undefined;

        const customer_addresses = await db.customer_addresses.findByPk(id, options);

        await customer_addresses.update({
            deletedBy: currentUser.id
        }, {
            transaction,
        });

        await customer_addresses.destroy({
            transaction
        });

        return customer_addresses;
    }

    static async findBy(where, options) {
        const transaction = (options && options.transaction) || undefined;

        const customer_addresses = await db.customer_addresses.findOne(
            { where },
            { transaction },
        );

        if (!customer_addresses) {
            return customer_addresses;
        }

        const output = customer_addresses.get({plain: true});

        
        
        
        
        
        
        
        
        
        
        
        
        output.orders_delivery_address = await customer_addresses.getOrders_delivery_address({
            transaction
        });
        
        
        
        
        
        
        
        
        
        output.customer = await customer_addresses.getCustomer({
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
        as: 'customer',
        
        where: filter.customer ? {
          [Op.or]: [
            { id: { [Op.in]: filter.customer.split('|').map(term => Utils.uuid(term)) } },
            {
              firstName: {
                [Op.or]: filter.customer.split('|').map(term => ({ [Op.iLike]: `%${term}%` }))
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

            
            if (filter.label) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'customer_addresses',
                        'label',
                        filter.label,
                    ),
                };
            }
            
            if (filter.recipient_name) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'customer_addresses',
                        'recipient_name',
                        filter.recipient_name,
                    ),
                };
            }
            
            if (filter.phone) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'customer_addresses',
                        'phone',
                        filter.phone,
                    ),
                };
            }
            
            if (filter.address_line) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'customer_addresses',
                        'address_line',
                        filter.address_line,
                    ),
                };
            }
            
            if (filter.landmark) {
                where = {
                    ...where,
                    [Op.and]: Utils.ilike(
                        'customer_addresses',
                        'landmark',
                        filter.landmark,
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
            

            if (filter.active !== undefined) {
                where = {
                    ...where,
                    active: filter.active === true || filter.active === 'true'
                };
            }

            
            if (filter.is_default) {
                where = {
                    ...where,
                is_default: filter.is_default,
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
            const { rows, count } = await db.customer_addresses.findAndCountAll(queryOptions);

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
                        'customer_addresses',
                        'label',
                        query,
                    ),
                ],
            };
        }

        const records = await db.customer_addresses.findAll({
            attributes: [ 'id', 'label' ],
            where,
            limit: limit ? Number(limit) : undefined,
            offset: offset ? Number(offset) : undefined,
            orderBy: [['label', 'ASC']],
        });

        return records.map((record) => ({
            id: record.id,
            label: record.label,
        }));
    }

    
};

