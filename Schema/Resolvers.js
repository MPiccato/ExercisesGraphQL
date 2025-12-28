const {users} = require("../FakeUsers");

const resolvers = {
    Query:  {
        getUsers:() => {
            return users
        }
        
    }
}

module.exports = {resolvers};