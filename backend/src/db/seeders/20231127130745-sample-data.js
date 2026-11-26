





















const db = require('../models');
const Users = db.users;






const CustomerAddresses = db.customer_addresses;

const Restaurants = db.restaurants;

const RestaurantOpeningHours = db.restaurant_opening_hours;

const FoodCategories = db.food_categories;

const MenuItems = db.menu_items;

const Carts = db.carts;

const CartItems = db.cart_items;

const Drivers = db.drivers;

const Orders = db.orders;

const OrderItems = db.order_items;

const OrderStatusEvents = db.order_status_events;

const Reviews = db.reviews;

const RestaurantPayouts = db.restaurant_payouts;

const DriverEarnings = db.driver_earnings;

const PlatformFees = db.platform_fees;







const CustomerAddressesData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "label": "Home",
            
        
    
        
        
            
                "recipient_name": "Amina Cherif",
            
        
    
        
        
            
                "phone": "+213555010201",
            
        
    
        
        
            
                "address_line": "Rue Emir Abdelkader, Quartier Centre",
            
        
    
        
        
            
                "landmark": "Near the main post office",
            
        
    
        
        
            
                "latitude": 36.2615,
            
        
    
        
        
            
                "longitude": 2.2184,
            
        
    
        
        
            
                "is_default": true,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "label": "Work",
            
        
    
        
        
            
                "recipient_name": "Amina Cherif",
            
        
    
        
        
            
                "phone": "+213555010201",
            
        
    
        
        
            
                "address_line": "Zone Administrative, Khemis Miliana",
            
        
    
        
        
            
                "landmark": "Opposite the municipality office",
            
        
    
        
        
            
                "latitude": 36.2623,
            
        
    
        
        
            
                "longitude": 2.2202,
            
        
    
        
        
            
                "is_default": false,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "label": "Home",
            
        
    
        
        
            
                "recipient_name": "Yacine Bouzid",
            
        
    
        
        
            
                "phone": "+213555010202",
            
        
    
        
        
            
                "address_line": "Cite 500 Logements, Bloc B",
            
        
    
        
        
            
                "landmark": "Near the local pharmacy",
            
        
    
        
        
            
                "latitude": 36.2599,
            
        
    
        
        
            
                "longitude": 2.2148,
            
        
    
        
        
            
                "is_default": true,
            
        
    
    },
    
];



const RestaurantsData = [
    
    {
    
        
        
            
                "name": "Dar El Couscous",
            
        
    
        
        
            
                "name_ar": "دار الكسكس",
            
        
    
        
        
            
                "description": "Traditional Algerian dishes with family recipes.",
            
        
    
        
        
            
                "description_ar": "أطباق جزائرية تقليدية بوصفات عائلية.",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "phone": "+213555020101",
            
        
    
        
        
            
                "address_text": "Centre Ville, Khemis Miliana",
            
        
    
        
        
            
                "latitude": 36.2612,
            
        
    
        
        
            
                "longitude": 2.2191,
            
        
    
        
        
            
                "status": "temporarily_closed",
            
        
    
        
        
            
                "is_open_now": true,
            
        
    
        
        
            
                "avg_prep_time_min": 25,
            
        
    
        
        
            
                "min_order_amount": 800,
            
        
    
        
        
            
                "delivery_fee_base": 150,
            
        
    
        
        
            
                "commission_rate": 0.12,
            
        
    
        
        
            
                "rating_avg": 4.6,
            
        
    
        
        
            
                "rating_count": 138,
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
    },
    
    {
    
        
        
            
                "name": "Orange Grill House",
            
        
    
        
        
            
                "name_ar": "أورانج غريل هاوس",
            
        
    
        
        
            
                "description": "Premium grilled meats, sandwiches and fries.",
            
        
    
        
        
            
                "description_ar": "مشاوي فاخرة وسندويشات وبطاطا مقلية.",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "phone": "+213555020102",
            
        
    
        
        
            
                "address_text": "Route de Miliana, Khemis Miliana",
            
        
    
        
        
            
                "latitude": 36.2598,
            
        
    
        
        
            
                "longitude": 2.2216,
            
        
    
        
        
            
                "status": "temporarily_closed",
            
        
    
        
        
            
                "is_open_now": true,
            
        
    
        
        
            
                "avg_prep_time_min": 20,
            
        
    
        
        
            
                "min_order_amount": 900,
            
        
    
        
        
            
                "delivery_fee_base": 200,
            
        
    
        
        
            
                "commission_rate": 0.13,
            
        
    
        
        
            
                "rating_avg": 4.4,
            
        
    
        
        
            
                "rating_count": 95,
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
    },
    
    {
    
        
        
            
                "name": "Patisserie El Bahdja",
            
        
    
        
        
            
                "name_ar": "حلويات البهجة",
            
        
    
        
        
            
                "description": "Desserts, pastries and fresh juices.",
            
        
    
        
        
            
                "description_ar": "حلويات ومعجنات وعصائر طازجة.",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "phone": "+213555020103",
            
        
    
        
        
            
                "address_text": "Rue Nationale, Khemis Miliana",
            
        
    
        
        
            
                "latitude": 36.2627,
            
        
    
        
        
            
                "longitude": 2.2177,
            
        
    
        
        
            
                "status": "temporarily_closed",
            
        
    
        
        
            
                "is_open_now": true,
            
        
    
        
        
            
                "avg_prep_time_min": 15,
            
        
    
        
        
            
                "min_order_amount": 600,
            
        
    
        
        
            
                "delivery_fee_base": 150,
            
        
    
        
        
            
                "commission_rate": 0.1,
            
        
    
        
        
            
                "rating_avg": 4.7,
            
        
    
        
        
            
                "rating_count": 210,
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
    },
    
];



const RestaurantOpeningHoursData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "day_of_week": "tuesday",
            
        
    
        
        
            
                "opens_at": "11:30",
            
        
    
        
        
            
                "closes_at": "22:30",
            
        
    
        
        
            
                "is_closed": false,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "day_of_week": "friday",
            
        
    
        
        
            
                "opens_at": "12:30",
            
        
    
        
        
            
                "closes_at": "23:00",
            
        
    
        
        
            
                "is_closed": false,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "day_of_week": "thursday",
            
        
    
        
        
            
                "opens_at": "12:00",
            
        
    
        
        
            
                "closes_at": "22:00",
            
        
    
        
        
            
                "is_closed": true,
            
        
    
    },
    
];



const FoodCategoriesData = [
    
    {
    
        
        
            
                "name": "Burgers",
            
        
    
        
        
            
                "name_ar": "برغر",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "sort_order": 1,
            
        
    
        
        
            
                "is_active": true,
            
        
    
    },
    
    {
    
        
        
            
                "name": "Pizza",
            
        
    
        
        
            
                "name_ar": "بيتزا",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "sort_order": 2,
            
        
    
        
        
            
                "is_active": true,
            
        
    
    },
    
    {
    
        
        
            
                "name": "Traditional",
            
        
    
        
        
            
                "name_ar": "تقليدي",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "sort_order": 3,
            
        
    
        
        
            
                "is_active": true,
            
        
    
    },
    
];



const MenuItemsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "name": "Couscous Royal",
            
        
    
        
        
            
                "name_ar": "كسكس رويال",
            
        
    
        
        
            
                "description": "Couscous with vegetables and mixed meats.",
            
        
    
        
        
            
                "description_ar": "كسكس بالخضر ومزيج من اللحوم.",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "price": 1400,
            
        
    
        
        
            
                "is_available": true,
            
        
    
        
        
            
                "prep_time_min": 30,
            
        
    
        
        
            
                "sort_order": 1,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "name": "Chakhchoukha",
            
        
    
        
        
            
                "name_ar": "شخشوخة",
            
        
    
        
        
            
                "description": "Traditional chakhchoukha with red sauce.",
            
        
    
        
        
            
                "description_ar": "شخشوخة تقليدية بمرق أحمر.",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "price": 1200,
            
        
    
        
        
            
                "is_available": true,
            
        
    
        
        
            
                "prep_time_min": 25,
            
        
    
        
        
            
                "sort_order": 2,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "name": "Classic Beef Burger",
            
        
    
        
        
            
                "name_ar": "برغر لحم كلاسيكي",
            
        
    
        
        
            
                "description": "Beef burger with cheddar, lettuce and sauce.",
            
        
    
        
        
            
                "description_ar": "برغر لحم مع شيدر وخس وصلصة.",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "price": 950,
            
        
    
        
        
            
                "is_available": true,
            
        
    
        
        
            
                "prep_time_min": 18,
            
        
    
        
        
            
                "sort_order": 1,
            
        
    
    },
    
];



const CartsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "abandoned",
            
        
    
        
        
            
                "subtotal_amount": 2600,
            
        
    
        
        
            
                "delivery_fee": 150,
            
        
    
        
        
            
                "total_amount": 2750,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "converted",
            
        
    
        
        
            
                "subtotal_amount": 1900,
            
        
    
        
        
            
                "delivery_fee": 200,
            
        
    
        
        
            
                "total_amount": 2100,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "converted",
            
        
    
        
        
            
                "subtotal_amount": 1300,
            
        
    
        
        
            
                "delivery_fee": 150,
            
        
    
        
        
            
                "total_amount": 1450,
            
        
    
    },
    
];



const CartItemsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "quantity": 1,
            
        
    
        
        
            
                "unit_price": 1400,
            
        
    
        
        
            
                "line_total": 1400,
            
        
    
        
        
            
                "special_instructions": "No spicy harissa",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "quantity": 1,
            
        
    
        
        
            
                "unit_price": 1200,
            
        
    
        
        
            
                "line_total": 1200,
            
        
    
        
        
            
                "special_instructions": "Extra sauce on the side",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "quantity": 2,
            
        
    
        
        
            
                "unit_price": 950,
            
        
    
        
        
            
                "line_total": 1900,
            
        
    
        
        
            
                "special_instructions": "No onions",
            
        
    
    },
    
];



const DriversData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "pending_verification",
            
        
    
        
        
            
                "availability": "online",
            
        
    
        
        
            
                "vehicle_type": "motorbike",
            
        
    
        
        
            
                "vehicle_plate": "16-345678",
            
        
    
        
        
            
                // type code here for "files" field
            
        
    
        
        
            
                "current_latitude": 36.261,
            
        
    
        
        
            
                "current_longitude": 2.216,
            
        
    
        
        
            
                "rating_avg": 4.8,
            
        
    
        
        
            
                "rating_count": 56,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "suspended",
            
        
    
        
        
            
                "availability": "offline",
            
        
    
        
        
            
                "vehicle_type": "scooter",
            
        
    
        
        
            
                "vehicle_plate": "44-112233",
            
        
    
        
        
            
                // type code here for "files" field
            
        
    
        
        
            
                "current_latitude": 36.259,
            
        
    
        
        
            
                "current_longitude": 2.219,
            
        
    
        
        
            
                "rating_avg": 4.5,
            
        
    
        
        
            
                "rating_count": 31,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "active",
            
        
    
        
        
            
                "availability": "online",
            
        
    
        
        
            
                "vehicle_type": "motorbike",
            
        
    
        
        
            
                "vehicle_plate": "16-778899",
            
        
    
        
        
            
                // type code here for "files" field
            
        
    
        
        
            
                "current_latitude": 36.263,
            
        
    
        
        
            
                "current_longitude": 2.214,
            
        
    
        
        
            
                "rating_avg": 0,
            
        
    
        
        
            
                "rating_count": 0,
            
        
    
    },
    
];



const OrdersData = [
    
    {
    
        
        
            
                "order_number": "YEDK-2026-000101",
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "order_status": "restaurant_accepted",
            
        
    
        
        
            
                "payment_method": "cash_on_delivery",
            
        
    
        
        
            
                "payment_status": "paid",
            
        
    
        
        
            
                "subtotal_amount": 2600,
            
        
    
        
        
            
                "delivery_fee": 150,
            
        
    
        
        
            
                "commission_amount": 312,
            
        
    
        
        
            
                "total_amount": 2750,
            
        
    
        
        
            
                "customer_note": "Call upon arrival",
            
        
    
        
        
            
                "estimated_prep_time_min": 25,
            
        
    
        
        
            
                "placed_at": new Date('2026-11-26T11:05:00Z'),
            
        
    
        
        
            
                "accepted_at": new Date('2026-11-26T11:10:00Z'),
            
        
    
        
        
            
                "picked_up_at": new Date('2026-11-26T11:45:00Z'),
            
        
    
        
        
            
                "delivered_at": new Date('2026-11-26T12:05:00Z'),
            
        
    
    },
    
    {
    
        
        
            
                "order_number": "YEDK-2026-000102",
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "order_status": "ready_for_pickup",
            
        
    
        
        
            
                "payment_method": "cash_on_delivery",
            
        
    
        
        
            
                "payment_status": "paid",
            
        
    
        
        
            
                "subtotal_amount": 1900,
            
        
    
        
        
            
                "delivery_fee": 200,
            
        
    
        
        
            
                "commission_amount": 247,
            
        
    
        
        
            
                "total_amount": 2100,
            
        
    
        
        
            
                "customer_note": "Leave at the door",
            
        
    
        
        
            
                "estimated_prep_time_min": 20,
            
        
    
        
        
            
                "placed_at": new Date('2026-11-25T19:15:00Z'),
            
        
    
        
        
            
                "accepted_at": new Date('2026-11-25T19:20:00Z'),
            
        
    
        
        
            
                "picked_up_at": new Date('2026-11-25T19:55:00Z'),
            
        
    
        
        
            
                "delivered_at": new Date('2026-11-25T20:20:00Z'),
            
        
    
    },
    
    {
    
        
        
            
                "order_number": "YEDK-2026-000103",
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "order_status": "on_the_way",
            
        
    
        
        
            
                "payment_method": "cash_on_delivery",
            
        
    
        
        
            
                "payment_status": "paid",
            
        
    
        
        
            
                "subtotal_amount": 1300,
            
        
    
        
        
            
                "delivery_fee": 150,
            
        
    
        
        
            
                "commission_amount": 130,
            
        
    
        
        
            
                "total_amount": 1450,
            
        
    
        
        
            
                "customer_note": "Please include napkins",
            
        
    
        
        
            
                "estimated_prep_time_min": 15,
            
        
    
        
        
            
                "placed_at": new Date('2026-11-24T16:40:00Z'),
            
        
    
        
        
            
                "accepted_at": new Date('2026-11-24T16:55:00Z'),
            
        
    
        
        
            
                "picked_up_at": new Date('2026-11-24T00:00:00Z'),
            
        
    
        
        
            
                "delivered_at": new Date('2026-11-24T00:00:00Z'),
            
        
    
    },
    
];



const OrderItemsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "item_name_snapshot": "Couscous Royal",
            
        
    
        
        
            
                "unit_price": 1400,
            
        
    
        
        
            
                "quantity": 1,
            
        
    
        
        
            
                "line_total": 1400,
            
        
    
        
        
            
                "special_instructions": "No spicy harissa",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "item_name_snapshot": "Chakhchoukha",
            
        
    
        
        
            
                "unit_price": 1200,
            
        
    
        
        
            
                "quantity": 1,
            
        
    
        
        
            
                "line_total": 1200,
            
        
    
        
        
            
                "special_instructions": "Extra sauce on the side",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "item_name_snapshot": "Classic Beef Burger",
            
        
    
        
        
            
                "unit_price": 950,
            
        
    
        
        
            
                "quantity": 2,
            
        
    
        
        
            
                "line_total": 1900,
            
        
    
        
        
            
                "special_instructions": "No onions",
            
        
    
    },
    
];



const OrderStatusEventsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "placed",
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "event_at": new Date('2026-11-26T11:05:00Z'),
            
        
    
        
        
            
                "note": "Order placed by customer",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "preparing",
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "event_at": new Date('2026-11-26T11:10:00Z'),
            
        
    
        
        
            
                "note": "Accepted by restaurant",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "status": "on_the_way",
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "event_at": new Date('2026-11-26T11:45:00Z'),
            
        
    
        
        
            
                "note": "Picked up by driver",
            
        
    
    },
    
];



const ReviewsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "rating": 5,
            
        
    
        
        
            
                "comment": "Excellent couscous and fast delivery",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "is_published": true,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "rating": 4,
            
        
    
        
        
            
                "comment": "Burger was tasty, fries could be hotter",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "is_published": true,
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "rating": 3,
            
        
    
        
        
            
                "comment": "Order was rejected, please update availability",
            
        
    
        
        
            
                // type code here for "images" field
            
        
    
        
        
            
                "is_published": true,
            
        
    
    },
    
];



const RestaurantPayoutsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "gross_sales_amount": 52000,
            
        
    
        
        
            
                "commission_amount": 6240,
            
        
    
        
        
            
                "net_payout_amount": 45760,
            
        
    
        
        
            
                "status": "canceled",
            
        
    
        
        
            
                "period_start": new Date('2026-11-01T00:00:00Z'),
            
        
    
        
        
            
                "period_end": new Date('2026-11-15T23:59:59Z'),
            
        
    
        
        
            
                "paid_at": new Date('2026-11-20T10:00:00Z'),
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "gross_sales_amount": 61000,
            
        
    
        
        
            
                "commission_amount": 7930,
            
        
    
        
        
            
                "net_payout_amount": 53070,
            
        
    
        
        
            
                "status": "paid",
            
        
    
        
        
            
                "period_start": new Date('2026-11-01T00:00:00Z'),
            
        
    
        
        
            
                "period_end": new Date('2026-11-15T23:59:59Z'),
            
        
    
        
        
            
                "paid_at": new Date('2026-11-20T10:30:00Z'),
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "gross_sales_amount": 34000,
            
        
    
        
        
            
                "commission_amount": 3400,
            
        
    
        
        
            
                "net_payout_amount": 30600,
            
        
    
        
        
            
                "status": "paid",
            
        
    
        
        
            
                "period_start": new Date('2026-11-01T00:00:00Z'),
            
        
    
        
        
            
                "period_end": new Date('2026-11-15T23:59:59Z'),
            
        
    
        
        
            
                "paid_at": new Date('2026-11-20T11:00:00Z'),
            
        
    
    },
    
];



const DriverEarningsData = [
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "delivery_fee_amount": 150,
            
        
    
        
        
            
                "bonus_amount": 0,
            
        
    
        
        
            
                "total_earning_amount": 150,
            
        
    
        
        
            
                "earned_at": new Date('2026-11-26T12:05:00Z'),
            
        
    
        
        
            
                "status": "canceled",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "delivery_fee_amount": 200,
            
        
    
        
        
            
                "bonus_amount": 50,
            
        
    
        
        
            
                "total_earning_amount": 250,
            
        
    
        
        
            
                "earned_at": new Date('2026-11-25T20:20:00Z'),
            
        
    
        
        
            
                "status": "pending",
            
        
    
    },
    
    {
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                // type code here for "relation_one" field
            
        
    
        
        
            
                "delivery_fee_amount": 0,
            
        
    
        
        
            
                "bonus_amount": 0,
            
        
    
        
        
            
                "total_earning_amount": 0,
            
        
    
        
        
            
                "earned_at": new Date('2026-11-24T16:55:00Z'),
            
        
    
        
        
            
                "status": "pending",
            
        
    
    },
    
];



const PlatformFeesData = [
    
    {
    
        
        
            
                "name": "Default delivery fee base",
            
        
    
        
        
            
                "fee_type": "delivery_fee",
            
        
    
        
        
            
                "amount": 150,
            
        
    
        
        
            
                "is_active": true,
            
        
    
        
        
            
                "effective_from": new Date('2026-01-01T00:00:00Z'),
            
        
    
        
        
            
                "effective_to": new Date('2026-12-31T23:59:59Z'),
            
        
    
    },
    
    {
    
        
        
            
                "name": "Peak hours delivery fee",
            
        
    
        
        
            
                "fee_type": "delivery_fee",
            
        
    
        
        
            
                "amount": 200,
            
        
    
        
        
            
                "is_active": true,
            
        
    
        
        
            
                "effective_from": new Date('2026-06-01T00:00:00Z'),
            
        
    
        
        
            
                "effective_to": new Date('2026-12-31T23:59:59Z'),
            
        
    
    },
    
    {
    
        
        
            
                "name": "Standard commission rate",
            
        
    
        
        
            
                "fee_type": "delivery_fee",
            
        
    
        
        
            
                "amount": 0.12,
            
        
    
        
        
            
                "is_active": true,
            
        
    
        
        
            
                "effective_from": new Date('2026-01-01T00:00:00Z'),
            
        
    
        
        
            
                "effective_to": new Date('2026-12-31T23:59:59Z'),
            
        
    
    },
    
];




    
    
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
            // Similar logic for "relation_many"
        
    

    
    
    
    
    
        
            
            async function associateCustomerAddressWithCustomer() {
            
                const relatedCustomer0 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const CustomerAddress0 = await CustomerAddresses.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (CustomerAddress0?.setCustomer)
                {
                    await
                    CustomerAddress0.
                    setCustomer(relatedCustomer0);
                }
            
                const relatedCustomer1 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const CustomerAddress1 = await CustomerAddresses.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (CustomerAddress1?.setCustomer)
                {
                    await
                    CustomerAddress1.
                    setCustomer(relatedCustomer1);
                }
            
                const relatedCustomer2 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const CustomerAddress2 = await CustomerAddresses.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (CustomerAddress2?.setCustomer)
                {
                    await
                    CustomerAddress2.
                    setCustomer(relatedCustomer2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
            
            async function associateRestaurantWithOwner() {
            
                const relatedOwner0 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Restaurant0 = await Restaurants.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Restaurant0?.setOwner)
                {
                    await
                    Restaurant0.
                    setOwner(relatedOwner0);
                }
            
                const relatedOwner1 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Restaurant1 = await Restaurants.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Restaurant1?.setOwner)
                {
                    await
                    Restaurant1.
                    setOwner(relatedOwner1);
                }
            
                const relatedOwner2 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Restaurant2 = await Restaurants.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Restaurant2?.setOwner)
                {
                    await
                    Restaurant2.
                    setOwner(relatedOwner2);
                }
            
        }
        
    

    
    
    
        
            
            async function associateRestaurantOpeningHourWithRestaurant() {
            
                const relatedRestaurant0 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const RestaurantOpeningHour0 = await RestaurantOpeningHours.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (RestaurantOpeningHour0?.setRestaurant)
                {
                    await
                    RestaurantOpeningHour0.
                    setRestaurant(relatedRestaurant0);
                }
            
                const relatedRestaurant1 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const RestaurantOpeningHour1 = await RestaurantOpeningHours.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (RestaurantOpeningHour1?.setRestaurant)
                {
                    await
                    RestaurantOpeningHour1.
                    setRestaurant(relatedRestaurant1);
                }
            
                const relatedRestaurant2 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const RestaurantOpeningHour2 = await RestaurantOpeningHours.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (RestaurantOpeningHour2?.setRestaurant)
                {
                    await
                    RestaurantOpeningHour2.
                    setRestaurant(relatedRestaurant2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    

    
    
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateMenuItemWithRestaurant() {
            
                const relatedRestaurant0 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const MenuItem0 = await MenuItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (MenuItem0?.setRestaurant)
                {
                    await
                    MenuItem0.
                    setRestaurant(relatedRestaurant0);
                }
            
                const relatedRestaurant1 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const MenuItem1 = await MenuItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (MenuItem1?.setRestaurant)
                {
                    await
                    MenuItem1.
                    setRestaurant(relatedRestaurant1);
                }
            
                const relatedRestaurant2 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const MenuItem2 = await MenuItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (MenuItem2?.setRestaurant)
                {
                    await
                    MenuItem2.
                    setRestaurant(relatedRestaurant2);
                }
            
        }
        
    
        
            
            async function associateMenuItemWithCategory() {
            
                const relatedCategory0 = await FoodCategories.findOne({
                    offset: Math.floor(Math.random() * (await FoodCategories.count())),
                });
                const MenuItem0 = await MenuItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (MenuItem0?.setCategory)
                {
                    await
                    MenuItem0.
                    setCategory(relatedCategory0);
                }
            
                const relatedCategory1 = await FoodCategories.findOne({
                    offset: Math.floor(Math.random() * (await FoodCategories.count())),
                });
                const MenuItem1 = await MenuItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (MenuItem1?.setCategory)
                {
                    await
                    MenuItem1.
                    setCategory(relatedCategory1);
                }
            
                const relatedCategory2 = await FoodCategories.findOne({
                    offset: Math.floor(Math.random() * (await FoodCategories.count())),
                });
                const MenuItem2 = await MenuItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (MenuItem2?.setCategory)
                {
                    await
                    MenuItem2.
                    setCategory(relatedCategory2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateCartWithCustomer() {
            
                const relatedCustomer0 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Cart0 = await Carts.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Cart0?.setCustomer)
                {
                    await
                    Cart0.
                    setCustomer(relatedCustomer0);
                }
            
                const relatedCustomer1 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Cart1 = await Carts.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Cart1?.setCustomer)
                {
                    await
                    Cart1.
                    setCustomer(relatedCustomer1);
                }
            
                const relatedCustomer2 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Cart2 = await Carts.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Cart2?.setCustomer)
                {
                    await
                    Cart2.
                    setCustomer(relatedCustomer2);
                }
            
        }
        
    
        
            
            async function associateCartWithRestaurant() {
            
                const relatedRestaurant0 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Cart0 = await Carts.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Cart0?.setRestaurant)
                {
                    await
                    Cart0.
                    setRestaurant(relatedRestaurant0);
                }
            
                const relatedRestaurant1 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Cart1 = await Carts.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Cart1?.setRestaurant)
                {
                    await
                    Cart1.
                    setRestaurant(relatedRestaurant1);
                }
            
                const relatedRestaurant2 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Cart2 = await Carts.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Cart2?.setRestaurant)
                {
                    await
                    Cart2.
                    setRestaurant(relatedRestaurant2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateCartItemWithCart() {
            
                const relatedCart0 = await Carts.findOne({
                    offset: Math.floor(Math.random() * (await Carts.count())),
                });
                const CartItem0 = await CartItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (CartItem0?.setCart)
                {
                    await
                    CartItem0.
                    setCart(relatedCart0);
                }
            
                const relatedCart1 = await Carts.findOne({
                    offset: Math.floor(Math.random() * (await Carts.count())),
                });
                const CartItem1 = await CartItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (CartItem1?.setCart)
                {
                    await
                    CartItem1.
                    setCart(relatedCart1);
                }
            
                const relatedCart2 = await Carts.findOne({
                    offset: Math.floor(Math.random() * (await Carts.count())),
                });
                const CartItem2 = await CartItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (CartItem2?.setCart)
                {
                    await
                    CartItem2.
                    setCart(relatedCart2);
                }
            
        }
        
    
        
            
            async function associateCartItemWithMenu_item() {
            
                const relatedMenu_item0 = await MenuItems.findOne({
                    offset: Math.floor(Math.random() * (await MenuItems.count())),
                });
                const CartItem0 = await CartItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (CartItem0?.setMenu_item)
                {
                    await
                    CartItem0.
                    setMenu_item(relatedMenu_item0);
                }
            
                const relatedMenu_item1 = await MenuItems.findOne({
                    offset: Math.floor(Math.random() * (await MenuItems.count())),
                });
                const CartItem1 = await CartItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (CartItem1?.setMenu_item)
                {
                    await
                    CartItem1.
                    setMenu_item(relatedMenu_item1);
                }
            
                const relatedMenu_item2 = await MenuItems.findOne({
                    offset: Math.floor(Math.random() * (await MenuItems.count())),
                });
                const CartItem2 = await CartItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (CartItem2?.setMenu_item)
                {
                    await
                    CartItem2.
                    setMenu_item(relatedMenu_item2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateDriverWithUser() {
            
                const relatedUser0 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Driver0 = await Drivers.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Driver0?.setUser)
                {
                    await
                    Driver0.
                    setUser(relatedUser0);
                }
            
                const relatedUser1 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Driver1 = await Drivers.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Driver1?.setUser)
                {
                    await
                    Driver1.
                    setUser(relatedUser1);
                }
            
                const relatedUser2 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Driver2 = await Drivers.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Driver2?.setUser)
                {
                    await
                    Driver2.
                    setUser(relatedUser2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
    
        
            
            async function associateOrderWithCustomer() {
            
                const relatedCustomer0 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Order0 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Order0?.setCustomer)
                {
                    await
                    Order0.
                    setCustomer(relatedCustomer0);
                }
            
                const relatedCustomer1 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Order1 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Order1?.setCustomer)
                {
                    await
                    Order1.
                    setCustomer(relatedCustomer1);
                }
            
                const relatedCustomer2 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Order2 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Order2?.setCustomer)
                {
                    await
                    Order2.
                    setCustomer(relatedCustomer2);
                }
            
        }
        
    
        
            
            async function associateOrderWithRestaurant() {
            
                const relatedRestaurant0 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Order0 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Order0?.setRestaurant)
                {
                    await
                    Order0.
                    setRestaurant(relatedRestaurant0);
                }
            
                const relatedRestaurant1 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Order1 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Order1?.setRestaurant)
                {
                    await
                    Order1.
                    setRestaurant(relatedRestaurant1);
                }
            
                const relatedRestaurant2 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Order2 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Order2?.setRestaurant)
                {
                    await
                    Order2.
                    setRestaurant(relatedRestaurant2);
                }
            
        }
        
    
        
            
            async function associateOrderWithDriver() {
            
                const relatedDriver0 = await Drivers.findOne({
                    offset: Math.floor(Math.random() * (await Drivers.count())),
                });
                const Order0 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Order0?.setDriver)
                {
                    await
                    Order0.
                    setDriver(relatedDriver0);
                }
            
                const relatedDriver1 = await Drivers.findOne({
                    offset: Math.floor(Math.random() * (await Drivers.count())),
                });
                const Order1 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Order1?.setDriver)
                {
                    await
                    Order1.
                    setDriver(relatedDriver1);
                }
            
                const relatedDriver2 = await Drivers.findOne({
                    offset: Math.floor(Math.random() * (await Drivers.count())),
                });
                const Order2 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Order2?.setDriver)
                {
                    await
                    Order2.
                    setDriver(relatedDriver2);
                }
            
        }
        
    
        
            
            async function associateOrderWithDelivery_addres() {
            
                const relatedDelivery_addres0 = await CustomerAddresses.findOne({
                    offset: Math.floor(Math.random() * (await CustomerAddresses.count())),
                });
                const Order0 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Order0?.setDelivery_addres)
                {
                    await
                    Order0.
                    setDelivery_addres(relatedDelivery_addres0);
                }
            
                const relatedDelivery_addres1 = await CustomerAddresses.findOne({
                    offset: Math.floor(Math.random() * (await CustomerAddresses.count())),
                });
                const Order1 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Order1?.setDelivery_addres)
                {
                    await
                    Order1.
                    setDelivery_addres(relatedDelivery_addres1);
                }
            
                const relatedDelivery_addres2 = await CustomerAddresses.findOne({
                    offset: Math.floor(Math.random() * (await CustomerAddresses.count())),
                });
                const Order2 = await Orders.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Order2?.setDelivery_addres)
                {
                    await
                    Order2.
                    setDelivery_addres(relatedDelivery_addres2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateOrderItemWithOrder() {
            
                const relatedOrder0 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const OrderItem0 = await OrderItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (OrderItem0?.setOrder)
                {
                    await
                    OrderItem0.
                    setOrder(relatedOrder0);
                }
            
                const relatedOrder1 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const OrderItem1 = await OrderItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (OrderItem1?.setOrder)
                {
                    await
                    OrderItem1.
                    setOrder(relatedOrder1);
                }
            
                const relatedOrder2 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const OrderItem2 = await OrderItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (OrderItem2?.setOrder)
                {
                    await
                    OrderItem2.
                    setOrder(relatedOrder2);
                }
            
        }
        
    
        
            
            async function associateOrderItemWithMenu_item() {
            
                const relatedMenu_item0 = await MenuItems.findOne({
                    offset: Math.floor(Math.random() * (await MenuItems.count())),
                });
                const OrderItem0 = await OrderItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (OrderItem0?.setMenu_item)
                {
                    await
                    OrderItem0.
                    setMenu_item(relatedMenu_item0);
                }
            
                const relatedMenu_item1 = await MenuItems.findOne({
                    offset: Math.floor(Math.random() * (await MenuItems.count())),
                });
                const OrderItem1 = await OrderItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (OrderItem1?.setMenu_item)
                {
                    await
                    OrderItem1.
                    setMenu_item(relatedMenu_item1);
                }
            
                const relatedMenu_item2 = await MenuItems.findOne({
                    offset: Math.floor(Math.random() * (await MenuItems.count())),
                });
                const OrderItem2 = await OrderItems.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (OrderItem2?.setMenu_item)
                {
                    await
                    OrderItem2.
                    setMenu_item(relatedMenu_item2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateOrderStatusEventWithOrder() {
            
                const relatedOrder0 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const OrderStatusEvent0 = await OrderStatusEvents.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (OrderStatusEvent0?.setOrder)
                {
                    await
                    OrderStatusEvent0.
                    setOrder(relatedOrder0);
                }
            
                const relatedOrder1 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const OrderStatusEvent1 = await OrderStatusEvents.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (OrderStatusEvent1?.setOrder)
                {
                    await
                    OrderStatusEvent1.
                    setOrder(relatedOrder1);
                }
            
                const relatedOrder2 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const OrderStatusEvent2 = await OrderStatusEvents.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (OrderStatusEvent2?.setOrder)
                {
                    await
                    OrderStatusEvent2.
                    setOrder(relatedOrder2);
                }
            
        }
        
    
        
    
        
            
            async function associateOrderStatusEventWithUpdated_by() {
            
                const relatedUpdated_by0 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const OrderStatusEvent0 = await OrderStatusEvents.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (OrderStatusEvent0?.setUpdated_by)
                {
                    await
                    OrderStatusEvent0.
                    setUpdated_by(relatedUpdated_by0);
                }
            
                const relatedUpdated_by1 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const OrderStatusEvent1 = await OrderStatusEvents.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (OrderStatusEvent1?.setUpdated_by)
                {
                    await
                    OrderStatusEvent1.
                    setUpdated_by(relatedUpdated_by1);
                }
            
                const relatedUpdated_by2 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const OrderStatusEvent2 = await OrderStatusEvents.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (OrderStatusEvent2?.setUpdated_by)
                {
                    await
                    OrderStatusEvent2.
                    setUpdated_by(relatedUpdated_by2);
                }
            
        }
        
    
        
    
        
    

    
    
    
        
            
            async function associateReviewWithRestaurant() {
            
                const relatedRestaurant0 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Review0 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Review0?.setRestaurant)
                {
                    await
                    Review0.
                    setRestaurant(relatedRestaurant0);
                }
            
                const relatedRestaurant1 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Review1 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Review1?.setRestaurant)
                {
                    await
                    Review1.
                    setRestaurant(relatedRestaurant1);
                }
            
                const relatedRestaurant2 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const Review2 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Review2?.setRestaurant)
                {
                    await
                    Review2.
                    setRestaurant(relatedRestaurant2);
                }
            
        }
        
    
        
            
            async function associateReviewWithCustomer() {
            
                const relatedCustomer0 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Review0 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Review0?.setCustomer)
                {
                    await
                    Review0.
                    setCustomer(relatedCustomer0);
                }
            
                const relatedCustomer1 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Review1 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Review1?.setCustomer)
                {
                    await
                    Review1.
                    setCustomer(relatedCustomer1);
                }
            
                const relatedCustomer2 = await Users.findOne({
                    offset: Math.floor(Math.random() * (await Users.count())),
                });
                const Review2 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Review2?.setCustomer)
                {
                    await
                    Review2.
                    setCustomer(relatedCustomer2);
                }
            
        }
        
    
        
            
            async function associateReviewWithOrder() {
            
                const relatedOrder0 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const Review0 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (Review0?.setOrder)
                {
                    await
                    Review0.
                    setOrder(relatedOrder0);
                }
            
                const relatedOrder1 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const Review1 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (Review1?.setOrder)
                {
                    await
                    Review1.
                    setOrder(relatedOrder1);
                }
            
                const relatedOrder2 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const Review2 = await Reviews.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (Review2?.setOrder)
                {
                    await
                    Review2.
                    setOrder(relatedOrder2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateRestaurantPayoutWithRestaurant() {
            
                const relatedRestaurant0 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const RestaurantPayout0 = await RestaurantPayouts.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (RestaurantPayout0?.setRestaurant)
                {
                    await
                    RestaurantPayout0.
                    setRestaurant(relatedRestaurant0);
                }
            
                const relatedRestaurant1 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const RestaurantPayout1 = await RestaurantPayouts.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (RestaurantPayout1?.setRestaurant)
                {
                    await
                    RestaurantPayout1.
                    setRestaurant(relatedRestaurant1);
                }
            
                const relatedRestaurant2 = await Restaurants.findOne({
                    offset: Math.floor(Math.random() * (await Restaurants.count())),
                });
                const RestaurantPayout2 = await RestaurantPayouts.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (RestaurantPayout2?.setRestaurant)
                {
                    await
                    RestaurantPayout2.
                    setRestaurant(relatedRestaurant2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
            
            async function associateDriverEarningWithDriver() {
            
                const relatedDriver0 = await Drivers.findOne({
                    offset: Math.floor(Math.random() * (await Drivers.count())),
                });
                const DriverEarning0 = await DriverEarnings.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (DriverEarning0?.setDriver)
                {
                    await
                    DriverEarning0.
                    setDriver(relatedDriver0);
                }
            
                const relatedDriver1 = await Drivers.findOne({
                    offset: Math.floor(Math.random() * (await Drivers.count())),
                });
                const DriverEarning1 = await DriverEarnings.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (DriverEarning1?.setDriver)
                {
                    await
                    DriverEarning1.
                    setDriver(relatedDriver1);
                }
            
                const relatedDriver2 = await Drivers.findOne({
                    offset: Math.floor(Math.random() * (await Drivers.count())),
                });
                const DriverEarning2 = await DriverEarnings.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (DriverEarning2?.setDriver)
                {
                    await
                    DriverEarning2.
                    setDriver(relatedDriver2);
                }
            
        }
        
    
        
            
            async function associateDriverEarningWithOrder() {
            
                const relatedOrder0 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const DriverEarning0 = await DriverEarnings.findOne({
                    order: [['id', 'ASC']],
                    offset: 0
                });
                if (DriverEarning0?.setOrder)
                {
                    await
                    DriverEarning0.
                    setOrder(relatedOrder0);
                }
            
                const relatedOrder1 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const DriverEarning1 = await DriverEarnings.findOne({
                    order: [['id', 'ASC']],
                    offset: 1
                });
                if (DriverEarning1?.setOrder)
                {
                    await
                    DriverEarning1.
                    setOrder(relatedOrder1);
                }
            
                const relatedOrder2 = await Orders.findOne({
                    offset: Math.floor(Math.random() * (await Orders.count())),
                });
                const DriverEarning2 = await DriverEarnings.findOne({
                    order: [['id', 'ASC']],
                    offset: 2
                });
                if (DriverEarning2?.setOrder)
                {
                    await
                    DriverEarning2.
                    setOrder(relatedOrder2);
                }
            
        }
        
    
        
    
        
    
        
    
        
    
        
    

    
    
    
        
    
        
    
        
    
        
    
        
    
        
    


module.exports = {
    up: async (queryInterface, Sequelize) => {
        
            
            
            
            
            
                
                await CustomerAddresses.bulkCreate(CustomerAddressesData);
                
            
            
                
                await Restaurants.bulkCreate(RestaurantsData);
                
            
            
                
                await RestaurantOpeningHours.bulkCreate(RestaurantOpeningHoursData);
                
            
            
                
                await FoodCategories.bulkCreate(FoodCategoriesData);
                
            
            
                
                await MenuItems.bulkCreate(MenuItemsData);
                
            
            
                
                await Carts.bulkCreate(CartsData);
                
            
            
                
                await CartItems.bulkCreate(CartItemsData);
                
            
            
                
                await Drivers.bulkCreate(DriversData);
                
            
            
                
                await Orders.bulkCreate(OrdersData);
                
            
            
                
                await OrderItems.bulkCreate(OrderItemsData);
                
            
            
                
                await OrderStatusEvents.bulkCreate(OrderStatusEventsData);
                
            
            
                
                await Reviews.bulkCreate(ReviewsData);
                
            
            
                
                await RestaurantPayouts.bulkCreate(RestaurantPayoutsData);
                
            
            
                
                await DriverEarnings.bulkCreate(DriverEarningsData);
                
            
            
                
                await PlatformFees.bulkCreate(PlatformFeesData);
                
            
            await Promise.all([
            
                
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                        // Similar logic for "relation_many"
                    
                
            
                
                
                
                
                    
                        
                        await associateCustomerAddressWithCustomer(),
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                        
                        await associateRestaurantWithOwner(),
                    
                
            
                
                
                    
                        
                        await associateRestaurantOpeningHourWithRestaurant(),
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateMenuItemWithRestaurant(),
                    
                
                    
                        
                        await associateMenuItemWithCategory(),
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateCartWithCustomer(),
                    
                
                    
                        
                        await associateCartWithRestaurant(),
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateCartItemWithCart(),
                    
                
                    
                        
                        await associateCartItemWithMenu_item(),
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateDriverWithUser(),
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                
                    
                        
                        await associateOrderWithCustomer(),
                    
                
                    
                        
                        await associateOrderWithRestaurant(),
                    
                
                    
                        
                        await associateOrderWithDriver(),
                    
                
                    
                        
                        await associateOrderWithDelivery_addres(),
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateOrderItemWithOrder(),
                    
                
                    
                        
                        await associateOrderItemWithMenu_item(),
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateOrderStatusEventWithOrder(),
                    
                
                    
                
                    
                        
                        await associateOrderStatusEventWithUpdated_by(),
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateReviewWithRestaurant(),
                    
                
                    
                        
                        await associateReviewWithCustomer(),
                    
                
                    
                        
                        await associateReviewWithOrder(),
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateRestaurantPayoutWithRestaurant(),
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                        
                        await associateDriverEarningWithDriver(),
                    
                
                    
                        
                        await associateDriverEarningWithOrder(),
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
                
                
                    
                
                    
                
                    
                
                    
                
                    
                
                    
                
            
            ]);
        
    },

    down: async (queryInterface, Sequelize) => {
        
            
            
            
            
            
            await queryInterface.bulkDelete('customer_addresses', null, {});
            
            
            await queryInterface.bulkDelete('restaurants', null, {});
            
            
            await queryInterface.bulkDelete('restaurant_opening_hours', null, {});
            
            
            await queryInterface.bulkDelete('food_categories', null, {});
            
            
            await queryInterface.bulkDelete('menu_items', null, {});
            
            
            await queryInterface.bulkDelete('carts', null, {});
            
            
            await queryInterface.bulkDelete('cart_items', null, {});
            
            
            await queryInterface.bulkDelete('drivers', null, {});
            
            
            await queryInterface.bulkDelete('orders', null, {});
            
            
            await queryInterface.bulkDelete('order_items', null, {});
            
            
            await queryInterface.bulkDelete('order_status_events', null, {});
            
            
            await queryInterface.bulkDelete('reviews', null, {});
            
            
            await queryInterface.bulkDelete('restaurant_payouts', null, {});
            
            
            await queryInterface.bulkDelete('driver_earnings', null, {});
            
            
            await queryInterface.bulkDelete('platform_fees', null, {});
            
        
    },
};