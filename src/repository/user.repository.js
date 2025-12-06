import User from '../model/user.model.js'
export default class UserRepository {
    async findByEmail(email) {
        return User.findOne({ email });
    }

    async findById(id) {
        return User.findById(id);
    }

    async create(data) {
        return User.create(data);
    }

    async update(id, data) {
        return User.findByIdAndUpdate(id, data, { new: true });
    }
}
