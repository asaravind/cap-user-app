using demo.user from '../db/schema';

service UserService {
    entity Users as projection on user.Users;
}