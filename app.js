
import express from 'express';
import clientRoutes from './routes/client.routes.js';
import employeesRoutes  from './routes/employee.routes.js';
import productsRoutes from './routes/product.routes.js'
import salesRoutes from './routes/sales.routes.js'
import suppliersRoutes from './routes/supplier.routes.js';

const app = express();
const PORT = 3001;

app.use(express.json());
app.use('/api/clients', clientRoutes);
app.use('/api/employees',employeesRoutes)
app.use('/api/product',productsRoutes)
app.use('/api/sale',salesRoutes)
app.use('/api/supplier',suppliersRoutes)

app.listen(PORT, () => {
  console.log(`Servidor corriendo en el puerto ${PORT}`);
});
