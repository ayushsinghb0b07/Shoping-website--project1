import express from 'express' 
import cors from 'cors'
import 'dotenv/config'
import connectDB from './config/mongodb.js';
import connectCloudinary from './config/cloudinary.js';
import userRouter from './routes/userRoute.js';
import productRouter from './routes/productRoute.js';
import orderRouter from './routes/orderRoute.js';
import { listProduct } from './controllers/productController.js';

//App Config

const app = express();
const port = process.env.PORT || 4000;
connectDB()
connectCloudinary()


// Middleware
app.use(express.json());
app.use(cors({
  origin: true,
  credentials: true,
  methods: ['GET','HEAD','PUT','PATCH','POST','DELETE','OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'token'],
  exposedHeaders: ['Authorization']
}));

// Debug: log incoming requests
app.use((req, res, next) => {
  try {
    console.log('Incoming request:', req.method, req.path, req.headers.authorization ? 'Authorization present' : 'no auth');
  } catch (e) {
    // ignore
  }
  next();
});
//API endpoints 

app.use('/api/user', userRouter)
app.use('/api/product', productRouter)
app.use('/api/order', orderRouter)

// Debug: list registered routes
setTimeout(() => {
  try {
    const routes = [];
    const stack = app._router && app._router.stack
    if (Array.isArray(stack)) {
      stack.forEach((r) => {
        if (r.route && r.route.path) {
          routes.push(Object.keys(r.route.methods).join(',').toUpperCase() + ' ' + r.route.path)
        } else if (r.name === 'router' && r.handle && Array.isArray(r.handle.stack)) {
          r.handle.stack.forEach((s) => {
            if (s.route && s.route.path) routes.push(Object.keys(s.route.methods).join(',').toUpperCase() + ' ' + s.route.path)
          })
        }
      })
    }
    console.log('Registered routes:\n', routes.join('\n'))
  } catch (e) {
    console.log('Error listing routes', e)
  }
}, 1000)

app.get('/', (req, res) => {
    res.send('API Working');
});

app.listen(port, () => {
    console.log('Server is running on port : ' + port);
});




