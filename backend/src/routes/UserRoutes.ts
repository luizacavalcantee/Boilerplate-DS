import { Router } from 'express';
import { UserController } from '@controllers';
import { authMiddleware } from 'src/middlewares';

const userRouter = Router();

userRouter.route('/').post(
  UserController.create,
);

userRouter.route('/:userId').patch(
  authMiddleware,
  UserController.update,
);

userRouter.route('/:userId').patch(UserController.update);

userRouter.route('/:userId').delete(
  authMiddleware,
  UserController.delete,
);

export default userRouter;
