using demo.user from '../db/schema';

@requires: 'authenticated-user'
@path:'/api/v1'
service UserService {
    entity Users as projection on user.Users;
    entity Roles as projection on user.Roles;
}