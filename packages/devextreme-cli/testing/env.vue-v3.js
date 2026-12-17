const fs = require('fs');
const path = require('path');

const rimraf = require('./utils/rimraf-async');
const runCommand = require('../src/utility/run-command');
const { depsVersionTagOptionName } = require('../src/utility/extract-deps-version-tag');
const localCliPackage = require('./utils/local-cli-package');

function getConfig({ engine, template, fileExtension }) {
    const appName = 'my-app';
    const sandboxPath = path.join(process.cwd(), `./testing/sandbox/${engine}`);
    const appPath = path.join(sandboxPath, appName);
    const routerFilePath = path.join(appPath, `src/router.${fileExtension}`);

    const config = {
        engine,
        appPath,
        deployPath: path.join(appPath, 'dist'),
        npmArgs: ['run', 'build'],
        fileExtension,
    };

    config.createApp = async(depsVersionTag) => {
        await rimraf(sandboxPath);
        fs.mkdirSync(sandboxPath, { recursive: true });

        const additionalArguments = depsVersionTag && [`--${depsVersionTagOptionName} ${depsVersionTag}`] || [];
        await runCommand('node', [
            ...localCliPackage.nodeArgs,
            path.join(process.cwd(), './index.js'),
            'new',
            'vue-app',
            '--layout=side-nav-outer-toolbar',
            `--template=${template}`,
            ...additionalArguments
        ], {
            cwd: sandboxPath,
            forceNoCmd: true
        });

        await runCommand('node', [
            path.join(process.cwd(), './index.js'),
            'add',
            'view',
            'new-page'
        ], {
            cwd: appPath,
            forceNoCmd: true
        });

        await rimraf(path.join(appPath, 'vue.config.js'));
    };

    config.setLayout = (layoutName) => {
        const regexToFind = /import defaultLayout from "\.\/layouts\/side-nav-\w+-toolbar/g;
        const newSubStr = `import defaultLayout from "./layouts/${layoutName}`;
        const data = fs.readFileSync(routerFilePath, 'utf8');
        const result = data.replace(regexToFind, newSubStr);
        fs.writeFileSync(routerFilePath, result, 'utf8');
    };

    return config;
}

const vueJs = getConfig({
    engine: 'vue-v3',
    template: 'javascript',
    fileExtension: 'js',
});

const vueTs = getConfig({
    engine: 'vue-v3-ts',
    template: 'typescript',
    fileExtension: 'ts',
});

module.exports = {
    vueJs,
    vueTs,
};
