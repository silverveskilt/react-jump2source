# Changelog

All notable changes to the package will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.4.0] - 2026-07-09
### Changed
- Babel plugin now embeds the full absolute file path in `data-source` attributes at build time, removing the need to supply `projectDir` at runtime
- `projectDir` parameter removed from `initJ2S` config — no env var or manual path configuration required

## [0.3.1] - 2026-07-08
### Fixed
- Default `enabled` to `true` instead of relying on `process.env.NODE_ENV === 'development'`

## [0.3.0] - 2026-07-07
### Added
- `trigger` option to use shift-click instead of meta-click as the navigation trigger
- Accept shorter `REACT_J2S_IGNORE_PATHS` alias for the ignore-paths env variable
- Vite setup instructions in the README

### Fixed
- Skip `Fragment` elements when assigning `data-source` attributes

## [0.2.5] - 2025-07-14
### Updated
- Updated readme: included an example using pwd in env configuration

## [0.2.4] - 2024-04-28
### Added
- Option to ignore certain file paths via `REACT_JUMP2SOURCE_IGNORE_PATHS` env variable

### Fixed
- fix babel source file being ignored by git

## [0.2.3] - 2024-04-20
### Fixup
- Readme

## [0.2.2] - 2024-04-20

### Added
- GitHub repository links in package.json
- Issues and homepage URLs for better package discoverability

## [0.2.1] - 2024-04-20
### Fixup
- fix dependencies

## [0.2.0] - 2024-04-20
### Updated
- Documentation

## [0.1.3] - 2024-04-20
### Updated
- Renamed package to react-jump2source

### Added
- Accepting custom resolver as argument, to be used with more IDEs

## [0.1.2] - 2024-04-19
### Updated
- Documentation to suggest --save-dev

## [0.1.1] - 2024-04-19
### Security
- Treat as disabled if root dir not provided

## [0.1.0] - 2024-04-19

### Added
- Initial release of b2cursor
