namespace demo.user;

using { cuid, managed } from '@sap/cds/common';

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


entity Audit : cuid, managed {
    users  : Association to Users;
    roles  : Association to Roles;
}
