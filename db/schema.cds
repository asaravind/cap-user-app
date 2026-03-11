namespace demo.user;

entity Users{
    key ID : Integer;
    name : String(100);
    email : String (150);
    phone : String (50);
    roles : Association to Roles;
}

entity Roles {
    key ID : Integer;
    name : String(100);
    desc : String(100);
    users : Association to many Users on users.roles = $self;

}