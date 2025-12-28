const {ApolloServer} = require('apollo-server-express');
const express = require('express');
const {typeDefs} = require('./Schema/TypeDefs');
const {resolvers} = require('./Schema/Resolvers');
async function startServer() {
    const server = new ApolloServer({typeDefs, resolvers});
    await server.start();

    const app = express();
    server.applyMiddleware({app});

    app.listen({port:3001}, ()=>{
        console.log(`Server ready at http://localhost:3001${server.graphqlPath}`);
    })
}

startServer();