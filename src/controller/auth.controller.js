export default class UserController {
    constructor(userService) {
        this.userService = userService;
    }

    register = async (req, res) => {
        try {
            const result = await this.userService.register(req.body);

            res.status(201).json({
                message: "User created successfully",
                user: result.user,
                token: result.token,
            });

        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    login = async (req, res) => {
        try {
            const { email, password } = req.body;
            const result = await this.userService.login(email, password);

            res.status(200).json({
                message: "Login successful",
                user: result.user,
                token: result.token,
            });

        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };

    update = async (req, res) => {
        try {
            const updated = await this.userService.update(req.params.id, req.body);

            res.status(200).json({
                message: "User updated successfully",
                user: updated,
            });

        } catch (error) {
            res.status(400).json({ message: error.message });
        }
    };
}
