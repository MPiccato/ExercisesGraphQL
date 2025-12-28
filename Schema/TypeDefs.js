const {gql} = require('apollo-server');

const typeDefs = gql`
    type User {
        name: String!
        age: Int,
        married: Boolean
    }
    
    type Query {
        getUsers: [User]!
    }
`

module.exports = {typeDefs};