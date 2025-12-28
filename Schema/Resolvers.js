const {users} = require("../FakeUsers");

const resolvers = {
    Query:  {
        getUsers:() => {
            return users
        }    
    },
    Mutation: {
        createUser: (parent, args) => {
            const newUser = args;
            users.push(newUser);
            return newUser;
        }
    }


}

module.exports = {resolvers};