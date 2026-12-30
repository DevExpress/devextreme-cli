## v2.1.1

- Updated dependencies and applied security fixes.

## v2.1.0

- Added support for DevExtreme v26.2. Updated DevExtreme version to `26.2.3`.
- Angular applications are now created zoneless. `add-layout` adds `zone.js` only to applications that use zone-based change detection.
- Added the `--template=typescript|javascript` option to `new vue-app`.
- Replaced the deprecated Sass `color.alpha()` function in application templates.
- Updated dependencies and applied security fixes.

## v2.0.0

- `ng add devextreme-schematics` now saves `devextreme-schematics` to `devDependencies`.
- Updated dependencies and applied security fixes.

## v1.19.0

- Added support for Angular 21.
- Updated DevExtreme version to `26.1.6`.
- Fixed `add devextreme-vue` for TypeScript applications.
- Fixed `styleUrl` in Angular components generated using `add view`.
- Migrated tests to Vitest.
- Migrated lint checks to ESLint in `devextreme-schematics`.
- Updated dependencies and applied security fixes.

## v1.18.0

- Updated DevExtreme Schematics to Angular 20.
- Bumped `create-next-app` version to `16.3.3`.
- Updated DevExtreme version to `26.1.5`
- Switched the default theme in application templates to `dx.fluent.blue.light`.
- Moved theme generation into the application scaffolding pipeline and removed `postinstall` scripts from application templates. Applications scaffolded with DevExtreme CLI now support the `ignore-scripts` npm setting.
- Updated dependencies and applied security fixes.
  
## v1.17.0

- Updated the `less` dependency from v3 to v4.
- Updated dependencies and applied security fixes.

## v1.16.0

- Added support for DevExtreme v26.1.
- Updated dependencies and applied security fixes.

## v1.15.0

- Migrated the repository from npm to pnpm.
- Updated dependencies and applied security fixes.
- Added minor security improvements to DevExtreme Schematics.

## v1.14.2

- Updated dependencies and applied security fixes.

## v1.14.1

- Fixed package resolving logic in the `migrate` command.
- Added dependency fixes.

## v1.14.0

- Updated DevExtreme Schematics to Angular 19.
- Updated the sample data source in application templates.
- Updated dependencies and applied security fixes.

## v1.13.0

- Added support for DevExtreme v25.2 and updated scaffolders.
- Angular templates updated to control flow syntax (`@if`/`@else`).
- Fixed form state management in React and Next.js templates.
- Updated dependencies and applied security fixes.

## v1.12.2

- Fixed issues with Angular application creation.
- Updated `migrate` command messages.
- Updated dependencies and applied security fixes.

## v1.12.1

- `migrate` command descriptions were updated.
- Added dependency fixes.

## v1.12.0

- The `migrate` command was added to DevExtreme CLI.
- The `angular-config-components` schematic was added to DevExtreme Schematics.

## v1.11.2

- Minor improvements.

## v1.11.1

- Minor improvements.

## v1.11.0

- The requirements for DevExtreme CLI were updated:    
    - Node.js v20.19.0 or later.
    - npm v9.6.0 or later.
