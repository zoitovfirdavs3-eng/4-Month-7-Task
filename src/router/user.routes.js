const { Router } = require("express");
const userController = require("../controller/user.controller");

const userRouter = Router();

userRouter
  .route("/:id")
  .get(userController.GET_USERS)
  .delete(userController.DELETE_USER)
  .put(userController.UPDATE_USER);

userRouter.get("/", userController.GET_USERS);

userRouter.post("/create", userController.CREATE_USER);

module.exports = userRouter;
