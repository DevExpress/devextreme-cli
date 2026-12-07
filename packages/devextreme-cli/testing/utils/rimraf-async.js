const fs = require('fs');
const { rimraf } = require('rimraf');

module.exports = async(path) => {
    if(fs.existsSync(path)) {
        await rimraf(path);
    }
};
