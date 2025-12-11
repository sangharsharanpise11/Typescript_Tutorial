"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
/*
Namespace :
A namespace in TypeScript is a way to logically group related code (functions, interfaces, classes, variables) under a single name.
Before ES6 modules existed, namespaces were used to avoid global scope pollution.
It is similar to a container or folder inside your TypeScript code.

📌 Why do we use Namespaces?

✔ Group related functionality
✔ Avoid name conflicts
✔ Create modular code without importing/exporting
✔ Older TypeScript codebases still use them
*/
var UserNameSpace;
(function (UserNameSpace) {
    class Auth {
        login() {
            console.log("user login function");
        }
    }
    UserNameSpace.Auth = Auth;
    function getList() {
        console.log("list of users", apiURL);
    }
    UserNameSpace.getList = getList;
    const apiURL = "wwww.com"; // here we are nor exporting apiUrl so its became private
})(UserNameSpace || (UserNameSpace = {}));
var AdminNameSpace;
(function (AdminNameSpace) {
    class Auth {
        login() {
            console.log("admin login function");
        }
    }
    AdminNameSpace.Auth = Auth;
    function getList() {
        console.log("list of admins");
    }
    AdminNameSpace.getList = getList;
})(AdminNameSpace || (AdminNameSpace = {}));
var user8 = new UserNameSpace.Auth();
user8.login();
UserNameSpace.getList();
var admin8 = new AdminNameSpace.Auth();
admin8.login();
AdminNameSpace.getList();
//# sourceMappingURL=Namespace.js.map