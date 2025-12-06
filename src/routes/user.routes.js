import express from "express";
import UserRepository from "../repository/user.repository.js";
import UserService from "../services/user.service.js";
import UserController from "../controller/auth.controller.js";
import { validate } from "../middleware/validate.js";
import { createUserDto } from "../dto/user.dto.js";

const router = express.Router();

// Dependency Injection
const userRepository = new UserRepository();
const userService = new UserService(userRepository);
const userController = new UserController(userService);

router.post("/register", validate(createUserDto), userController.register);
router.post("/login", userController.login);
router.put("/:id", userController.update);

export default router;
