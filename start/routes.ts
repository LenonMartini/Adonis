
import router from '@adonisjs/core/services/router'
import HomeController from '../app/controllers/home_controller.js'
import RegisterController from '../app/controllers/register_controller.js';
import AuthController from '../app/controllers/auth_controller.js';


router.get('/', [HomeController, 'index']).as('login');
router.get('/register', [RegisterController, 'index']).as('register');

router.group(() => {
    
    router.post('/register', [RegisterController, 'store']).as('register.store');
    router.post('/login', [AuthController, 'signin' ]).as('login.signin');
}).prefix('auth');