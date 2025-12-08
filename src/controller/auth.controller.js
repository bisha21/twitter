import { asyncHandler } from "../utils/asyncHandler";

export default class UserController {
    constructor(userService) {
        this.userService = userService;
    }

    register = asyncHandler(async (req, res) => {
        const result = await this.userService.register(req.body);

        res.status(201).json({
            message: "User created successfully",
            user: result.user,
            token: result.token,
        });
    });

    login = asyncHandler(async (req, res) => {
        const { email, password } = req.body;
        const result = await this.userService.login(email, password);

        res.status(200).json({
            message: "Login successful",
            user: result.user,
            token: result.token,
        });
    });

    update = asyncHandler(async (req, res) => {
        const updated = await this.userService.update(req.params.id, req.body);

        res.status(200).json({
            message: "User updated successfully",
            user: updated,
        });
    });
}
