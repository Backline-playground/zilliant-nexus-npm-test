# Zilliant Nexus NPM Test

Test repository for Backline's Nexus NPM integration.

## Purpose

This repository contains a Node.js application with:
- Vulnerable public packages fetched via Nexus proxy (for testing SCA remediation)
- Private scoped package from Nexus (`@zilliant/utils`)
- Express web application that uses all packages

## Requirements

- Nexus Repository running with NPM group repository
- `@zilliant/utils` package deployed to Nexus npm-hosted

## Installation

```bash
npm install
```

## Running

```bash
npm start
```
