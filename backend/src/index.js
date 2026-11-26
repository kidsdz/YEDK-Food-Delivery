
const express = require('express');
const cors = require('cors');
const app = express();
const passport = require('passport');
const path = require('path');
const fs = require('fs');
const bodyParser = require('body-parser');
const db = require('./db/models');
const config = require('./config');
const swaggerUI = require('swagger-ui-express');
const swaggerJsDoc = require('swagger-jsdoc');

const authRoutes = require('./routes/auth');
const fileRoutes = require('./routes/file');
const searchRoutes = require('./routes/search');
const sqlRoutes = require('./routes/sql');
const pexelsRoutes = require('./routes/pexels');

const openaiRoutes = require('./routes/openai');



const usersRoutes = require('./routes/users');

const rolesRoutes = require('./routes/roles');

const permissionsRoutes = require('./routes/permissions');

const customer_addressesRoutes = require('./routes/customer_addresses');

const restaurantsRoutes = require('./routes/restaurants');

const restaurant_opening_hoursRoutes = require('./routes/restaurant_opening_hours');

const food_categoriesRoutes = require('./routes/food_categories');

const menu_itemsRoutes = require('./routes/menu_items');

const cartsRoutes = require('./routes/carts');

const cart_itemsRoutes = require('./routes/cart_items');

const driversRoutes = require('./routes/drivers');

const ordersRoutes = require('./routes/orders');

const order_itemsRoutes = require('./routes/order_items');

const order_status_eventsRoutes = require('./routes/order_status_events');

const reviewsRoutes = require('./routes/reviews');

const restaurant_payoutsRoutes = require('./routes/restaurant_payouts');

const driver_earningsRoutes = require('./routes/driver_earnings');

const platform_feesRoutes = require('./routes/platform_fees');


const getBaseUrl = (url) => {
  if (!url) return '';
  return url.endsWith('/api') ? url.slice(0, -4) : url;
};

const options = {
  definition: {
    openapi: "3.0.0",
      info: {
        version: "1.0.0",
        title: "YEDK Food Delivery",
        description: "YEDK Food Delivery Online REST API for Testing and Prototyping application. You can perform all major operations with your entities - create, delete and etc.",
      },
    servers: [
      {
        url: getBaseUrl(process.env.NEXT_PUBLIC_BACK_API) || config.swaggerUrl,
        description: "Development server",
      }
    ],
    components: {
      securitySchemes: {
        bearerAuth: {
          type: 'http',
          scheme: 'bearer',
          bearerFormat: 'JWT',
        }
      },
      responses: {
        UnauthorizedError: {
          description: "Access token is missing or invalid"
        }
      }
    },
    security: [{
      bearerAuth: []
    }]
  },
  apis: ["./src/routes/*.js"],
};

const specs = swaggerJsDoc(options);
app.use('/api-docs', function (req, res, next) {
    swaggerUI.host = getBaseUrl(process.env.NEXT_PUBLIC_BACK_API) || req.get('host');
    next()
  }, swaggerUI.serve, swaggerUI.setup(specs))

app.use(cors({origin: true}));
require('./auth/auth');

app.use(bodyParser.json());

app.use('/api/auth', authRoutes);
app.use('/api/file', fileRoutes);
app.use('/api/pexels', pexelsRoutes);
app.enable('trust proxy');


app.use('/api/users', passport.authenticate('jwt', {session: false}), usersRoutes);

app.use('/api/roles', passport.authenticate('jwt', {session: false}), rolesRoutes);

app.use('/api/permissions', passport.authenticate('jwt', {session: false}), permissionsRoutes);

app.use('/api/customer_addresses', passport.authenticate('jwt', {session: false}), customer_addressesRoutes);

app.use('/api/restaurants', passport.authenticate('jwt', {session: false}), restaurantsRoutes);

app.use('/api/restaurant_opening_hours', passport.authenticate('jwt', {session: false}), restaurant_opening_hoursRoutes);

app.use('/api/food_categories', passport.authenticate('jwt', {session: false}), food_categoriesRoutes);

app.use('/api/menu_items', passport.authenticate('jwt', {session: false}), menu_itemsRoutes);

app.use('/api/carts', passport.authenticate('jwt', {session: false}), cartsRoutes);

app.use('/api/cart_items', passport.authenticate('jwt', {session: false}), cart_itemsRoutes);

app.use('/api/drivers', passport.authenticate('jwt', {session: false}), driversRoutes);

app.use('/api/orders', passport.authenticate('jwt', {session: false}), ordersRoutes);

app.use('/api/order_items', passport.authenticate('jwt', {session: false}), order_itemsRoutes);

app.use('/api/order_status_events', passport.authenticate('jwt', {session: false}), order_status_eventsRoutes);

app.use('/api/reviews', passport.authenticate('jwt', {session: false}), reviewsRoutes);

app.use('/api/restaurant_payouts', passport.authenticate('jwt', {session: false}), restaurant_payoutsRoutes);

app.use('/api/driver_earnings', passport.authenticate('jwt', {session: false}), driver_earningsRoutes);

app.use('/api/platform_fees', passport.authenticate('jwt', {session: false}), platform_feesRoutes);

app.use(
    '/api/openai',
    passport.authenticate('jwt', { session: false }),
    openaiRoutes,
);
app.use(
    '/api/ai',
    passport.authenticate('jwt', { session: false }),
    openaiRoutes,
);

app.use(
  '/api/search',
  passport.authenticate('jwt', { session: false }),
  searchRoutes);
app.use(
  '/api/sql',
  passport.authenticate('jwt', { session: false }),
  sqlRoutes);

  
const publicDir = path.join(
  __dirname,
  '../public',
);

if (fs.existsSync(publicDir)) {
  app.use('/', express.static(publicDir));

  app.get('*', function(request, response) {
    response.sendFile(
      path.resolve(publicDir, 'index.html'),
    );
  });
}

const PORT = process.env.NODE_ENV === 'dev_stage' ? 3000 : 8080;

  app.listen(PORT, () => {
    console.log(`Listening on port ${PORT}`);
  });

module.exports = app;
