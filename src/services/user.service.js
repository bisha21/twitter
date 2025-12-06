import bcrypt from "bcrypt";
import generateToken from "../utils/generateToken.js";

export default class UserService {
    constructor(userRepository) {
        this.userRepository = userRepository;
    }

    async register(data) {
        const { name, email, password, confirmPassword, address } = data;

        if (!name || !email || !password || !confirmPassword) {
            throw new Error("All fields are required");
        }

        if (password !== confirmPassword) {
            throw new Error("Password and confirm password do not match");
        }

        const existingUser = await this.userRepository.findByEmail(email);
        if (existingUser) {
            throw new Error("User already exists");
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = await this.userRepository.create({
            name,
            email,
            address,
            password: hashedPassword,
        });

        const token = generateToken({
            id: newUser._id,
            email: newUser.email,
            roles: newUser.roles,
        });

        return { user: newUser, token };
    }

    async login(email, password) {
        const user = await this.userRepository.findByEmail(email);
        if (!user) throw new Error("User not found");

        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) throw new Error("Invalid password");

        const userData = user.toObject();
        delete userData.password;

        const token = generateToken({
            id: user._id,
            email: user.email,
            roles: user.roles,
        });

        return { user: userData, token };
    }

    async update(id, data) {
        const user = await this.userRepository.findById(id);
        if (!user) throw new Error("User not found");

        if (data.password) {
            data.password = await bcrypt.hash(data.password, 10);
        }

        return this.userRepository.update(id, data);
    }
}
