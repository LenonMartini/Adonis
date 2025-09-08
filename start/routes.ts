
import router from '@adonisjs/core/services/router'
import { middleware } from '#start/kernel'
import HomeController from '../app/controllers/home_controller.js'
import RegisterController from '../app/controllers/register_controller.js';
import AuthController from '../app/controllers/auth_controller.js';
import DashboardController from '#controllers/dashboard_controller';


router.get('/', [HomeController, 'index']).as('login');
router.get('/register', [RegisterController, 'index']).as('register');

router.group(() => {
    
    router.post('/register', [RegisterController, 'store']).as('register.store');
    router.post('/login', [AuthController, 'signin' ]).as('login.signin');

    router
        .get('/dashboard', [DashboardController, 'index'])
        .as('dashboard')
        .use(middleware.auth())

    
}).prefix('auth');

