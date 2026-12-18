/**
 * Utils package - Utilidades compartidas del monorepo
 */

const utils = {
  formatDate: (date) => {
    return new Date(date).toISOString();
  },
  capitalize: (str) => {
    return str.charAt(0).toUpperCase() + str.slice(1);
  },
  sleep: (ms) => {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
};

module.exports = utils;