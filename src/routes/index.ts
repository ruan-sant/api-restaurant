import { Router } from 'express';

import { tablesSessionsRoutes } from './tables-session-routes'
import { productsRoutes } from './products-routes';
import { tablesRoutes } from './tables-routes';
import { ordersRoutes } from './orders-route';

const routes = Router();
routes.use('/tables-sessions', tablesSessionsRoutes)
routes.use('/products', productsRoutes);
routes.use('/tables', tablesRoutes);
routes.use('/orders', ordersRoutes);

export { routes }