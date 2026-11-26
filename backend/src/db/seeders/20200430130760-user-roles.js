
const { v4: uuid } = require("uuid");

module.exports = {
  /**
   * @param{import("sequelize").QueryInterface} queryInterface
   * @return {Promise<void>}
   */
  async up(queryInterface) {
    const createdAt = new Date();
    const updatedAt = new Date();

    /** @type {Map<string, string>} */
    const idMap = new Map();

    /**
     * @param {string} key
     * @return {string}
     */
    function getId(key) {
      if (idMap.has(key)) {
        return idMap.get(key);
      }
      const id = uuid();
      idMap.set(key, id);
      return id;
    }

    await queryInterface.bulkInsert("roles", [
      
      
      { id: getId("Administrator"), name: "Administrator", createdAt, updatedAt },
      
      
        
          { id: getId("platform_owner"), name: "platform_owner", createdAt, updatedAt },
        
          { id: getId("ops_manager"), name: "ops_manager", createdAt, updatedAt },
        
          { id: getId("restaurant_partner"), name: "restaurant_partner", createdAt, updatedAt },
        
          { id: getId("dispatch_lead"), name: "dispatch_lead", createdAt, updatedAt },
        
          { id: getId("support_agent"), name: "support_agent", createdAt, updatedAt },
        
      
      
      { id: getId("Public"), name: "Public", createdAt, updatedAt },
    ]);

    /**
     * @param {string} name
     */
    function createPermissions(name) {
      return [
        { id: getId(`CREATE_${name.toUpperCase()}`), createdAt, updatedAt, name: `CREATE_${name.toUpperCase()}` },
        { id: getId(`READ_${name.toUpperCase()}`), createdAt, updatedAt, name: `READ_${name.toUpperCase()}` },
        { id: getId(`UPDATE_${name.toUpperCase()}`), createdAt, updatedAt, name: `UPDATE_${name.toUpperCase()}` },
        { id: getId(`DELETE_${name.toUpperCase()}`), createdAt, updatedAt, name: `DELETE_${name.toUpperCase()}` }
      ];
    }

    const entities = [
      "users","roles","permissions","customer_addresses","restaurants","restaurant_opening_hours","food_categories","menu_items","carts","cart_items","drivers","orders","order_items","order_status_events","reviews","restaurant_payouts","driver_earnings","platform_fees",,
    ];
await queryInterface.bulkInsert("permissions", entities.flatMap(createPermissions));
await queryInterface.bulkInsert("permissions", [{ id: getId(`READ_API_DOCS`), createdAt, updatedAt, name: `READ_API_DOCS` }]);
await queryInterface.bulkInsert("permissions", [{ id: getId(`CREATE_SEARCH`), createdAt, updatedAt, name: `CREATE_SEARCH`}]);


await queryInterface.sequelize.query(`create table "rolesPermissionsPermissions"
(
"createdAt"           timestamp with time zone not null,
"updatedAt"           timestamp with time zone not null,
"roles_permissionsId" uuid                     not null,
"permissionId"        uuid                     not null,
primary key ("roles_permissionsId", "permissionId")
);`);


await queryInterface.bulkInsert("rolesPermissionsPermissions", [
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_USERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_USERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_USERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_USERS') },
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_USERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_USERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_USERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('UPDATE_USERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('UPDATE_USERS') },
                    
                  
                    
                  
                  
             
          
    
  
    
    
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_CUSTOMER_ADDRESSES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_CUSTOMER_ADDRESSES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_CUSTOMER_ADDRESSES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_CUSTOMER_ADDRESSES') },
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_CUSTOMER_ADDRESSES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_CUSTOMER_ADDRESSES') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_CUSTOMER_ADDRESSES') },
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_CUSTOMER_ADDRESSES') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_RESTAURANTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_RESTAURANTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_RESTAURANTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_RESTAURANTS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_RESTAURANTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_RESTAURANTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_RESTAURANTS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_RESTAURANTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_RESTAURANTS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_RESTAURANTS') },
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_RESTAURANTS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_RESTAURANT_OPENING_HOURS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('CREATE_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_RESTAURANT_OPENING_HOURS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_FOOD_CATEGORIES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_FOOD_CATEGORIES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_FOOD_CATEGORIES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_FOOD_CATEGORIES') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_FOOD_CATEGORIES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_FOOD_CATEGORIES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_FOOD_CATEGORIES') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_FOOD_CATEGORIES') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_FOOD_CATEGORIES') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_MENU_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_MENU_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_MENU_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_MENU_ITEMS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_MENU_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_MENU_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_MENU_ITEMS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('CREATE_MENU_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_MENU_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_MENU_ITEMS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_MENU_ITEMS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_CARTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_CARTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_CARTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_CARTS') },
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_CARTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_CARTS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_CARTS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_CART_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_CART_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_CART_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_CART_ITEMS') },
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_CART_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_CART_ITEMS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_CART_ITEMS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_DRIVERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_DRIVERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_DRIVERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_DRIVERS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_DRIVERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_DRIVERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_DRIVERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('CREATE_DRIVERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_DRIVERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('UPDATE_DRIVERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_DRIVERS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_ORDERS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_ORDERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_ORDERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('UPDATE_ORDERS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_ORDERS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('UPDATE_ORDERS') },
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_ORDER_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_ORDER_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_ORDER_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_ORDER_ITEMS') },
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_ORDER_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_ORDER_ITEMS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_ORDER_ITEMS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_ORDER_ITEMS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_ORDER_ITEMS') },
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_ORDER_ITEMS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_ORDER_STATUS_EVENTS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('CREATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('UPDATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('CREATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('UPDATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_ORDER_STATUS_EVENTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('UPDATE_ORDER_STATUS_EVENTS') },
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_REVIEWS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_REVIEWS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_REVIEWS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_REVIEWS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_REVIEWS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_REVIEWS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_REVIEWS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_REVIEWS') },
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_REVIEWS') },
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_REVIEWS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('UPDATE_REVIEWS') },
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_RESTAURANT_PAYOUTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_RESTAURANT_PAYOUTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_RESTAURANT_PAYOUTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_RESTAURANT_PAYOUTS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_RESTAURANT_PAYOUTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_RESTAURANT_PAYOUTS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_RESTAURANT_PAYOUTS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('READ_RESTAURANT_PAYOUTS') },
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_RESTAURANT_PAYOUTS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_DRIVER_EARNINGS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_DRIVER_EARNINGS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_DRIVER_EARNINGS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_DRIVER_EARNINGS') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_DRIVER_EARNINGS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_DRIVER_EARNINGS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_DRIVER_EARNINGS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('CREATE_DRIVER_EARNINGS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_DRIVER_EARNINGS') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('UPDATE_DRIVER_EARNINGS') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_DRIVER_EARNINGS') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
    
      
      
          
                
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_PLATFORM_FEES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('READ_PLATFORM_FEES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('UPDATE_PLATFORM_FEES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('DELETE_PLATFORM_FEES') },
                    
                  
                  
                
               
                
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_PLATFORM_FEES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('READ_PLATFORM_FEES') },
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('UPDATE_PLATFORM_FEES') },
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('READ_PLATFORM_FEES') },
                    
                  
                    
                  
                    
                  
                  
                
               
                
                  
                    
                  
                    
                      { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('READ_PLATFORM_FEES') },
                    
                  
                    
                  
                    
                  
                  
             
          
    
  
    
     
  
      
      
        
            { createdAt, updatedAt, roles_permissionsId: getId("platform_owner"), permissionId: getId('CREATE_SEARCH') },
        
            { createdAt, updatedAt, roles_permissionsId: getId("ops_manager"), permissionId: getId('CREATE_SEARCH') },
        
            { createdAt, updatedAt, roles_permissionsId: getId("restaurant_partner"), permissionId: getId('CREATE_SEARCH') },
        
            { createdAt, updatedAt, roles_permissionsId: getId("dispatch_lead"), permissionId: getId('CREATE_SEARCH') },
        
            { createdAt, updatedAt, roles_permissionsId: getId("support_agent"), permissionId: getId('CREATE_SEARCH') },
        
      
      
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_USERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_USERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_USERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_USERS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_ROLES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_ROLES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_ROLES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_ROLES') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_PERMISSIONS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_PERMISSIONS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_PERMISSIONS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_PERMISSIONS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_CUSTOMER_ADDRESSES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_CUSTOMER_ADDRESSES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_CUSTOMER_ADDRESSES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_CUSTOMER_ADDRESSES') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_RESTAURANTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_RESTAURANTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_RESTAURANTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_RESTAURANTS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_RESTAURANT_OPENING_HOURS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_RESTAURANT_OPENING_HOURS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_RESTAURANT_OPENING_HOURS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_RESTAURANT_OPENING_HOURS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_FOOD_CATEGORIES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_FOOD_CATEGORIES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_FOOD_CATEGORIES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_FOOD_CATEGORIES') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_MENU_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_MENU_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_MENU_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_MENU_ITEMS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_CARTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_CARTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_CARTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_CARTS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_CART_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_CART_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_CART_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_CART_ITEMS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_DRIVERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_DRIVERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_DRIVERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_DRIVERS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_ORDERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_ORDERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_ORDERS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_ORDERS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_ORDER_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_ORDER_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_ORDER_ITEMS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_ORDER_ITEMS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_ORDER_STATUS_EVENTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_ORDER_STATUS_EVENTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_ORDER_STATUS_EVENTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_ORDER_STATUS_EVENTS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_REVIEWS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_REVIEWS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_REVIEWS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_REVIEWS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_RESTAURANT_PAYOUTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_RESTAURANT_PAYOUTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_RESTAURANT_PAYOUTS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_RESTAURANT_PAYOUTS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_DRIVER_EARNINGS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_DRIVER_EARNINGS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_DRIVER_EARNINGS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_DRIVER_EARNINGS') },
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_PLATFORM_FEES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_PLATFORM_FEES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('UPDATE_PLATFORM_FEES') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('DELETE_PLATFORM_FEES') },
    
    
    
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('READ_API_DOCS') },
    { createdAt, updatedAt, roles_permissionsId: getId("Administrator"), permissionId: getId('CREATE_SEARCH') },
    ]);


  await queryInterface.sequelize.query(`UPDATE "users" SET "app_roleId"='${getId("SuperAdmin")}' WHERE "email"='super_admin@flatlogic.com'`);
  await queryInterface.sequelize.query(`UPDATE "users" SET "app_roleId"='${getId("Administrator")}' WHERE "email"='admin@flatlogic.com'`);
  
   
      
      
        
        
           await queryInterface.sequelize.query(`UPDATE "users" SET "app_roleId"='${getId("platform_owner")}' WHERE "email"='client@hello.com'`);
        await queryInterface.sequelize.query(`UPDATE "users" SET "app_roleId"='${getId("ops_manager")}' WHERE "email"='john@doe.com'`);
       
      
      

}
};

