/*
|--------------------------------------------------------------------------
| Routes file
|--------------------------------------------------------------------------
|
| The routes file is used for defining the HTTP routes.
|
*/
import router from '@adonisjs/core/services/router'
import { middleware } from './kernel.js'
const ProductsController = () => import('#controllers/products_controller')
const OrdersController = () => import('#controllers/orders_controller')
const AuthController = () => import('#controllers/auth_controller')

router.get('/', async () => {
  return {
    hello: 'world',
  }
})

router
  .group(() => {
    router
      .group(() => {
        router.resource('products', ProductsController).apiOnly()
        router.resource('orders', OrdersController).apiOnly()

        router
          .group(() => {
            router.get('me', [AuthController, 'me'])
            router.get('logout', [AuthController, 'logout'])
          })
          .prefix('/auth')
      })
      .use(
        middleware.auth({
          guards: ['api'],
        })
      )

    router
      .group(() => {
        router.get('products', [ProductsController, 'index'])
        router.get('products/:id', [ProductsController, 'show'])
        router.get('orders/:id', [OrdersController, 'show'])

        router
          .group(() => {
            router.post('login', [AuthController, 'login'])
            router.post('register', [AuthController, 'register'])
          })
          .prefix('/auth')
      })
      .prefix('public')
  })
  .prefix('/api/v1')
