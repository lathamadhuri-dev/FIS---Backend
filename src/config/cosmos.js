const { CosmosClient } = require('@azure/cosmos');

let client;
let database;

const getCosmosClient = () => {
  if (!client) {
    client = new CosmosClient({
      endpoint: process.env.COSMOS_ENDPOINT,
      key: process.env.COSMOS_KEY,
    });
  }
  return client;
};

const getDatabase = () => {
  if (!database) {
    database = getCosmosClient().database(process.env.COSMOS_DATABASE || 'FISDatabase');
  }
  return database;
};

const getContainer = (containerName) => getDatabase().container(containerName);

module.exports = { getContainer };
