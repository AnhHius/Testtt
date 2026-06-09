import express from 'express';
import { authenticate } from '../middlewares/auth.middleware';
// ...import controllers...

const router = express.Router();

// Example routes
router.get('/example', authenticate, (req, res) => {
    // ...controller logic...
    res.send('Example GET route');
});

router.post('/example', authenticate, (req, res) => {
    // ...controller logic...
    res.send('Example POST route');
});

// ...add more routes...

export default router;
