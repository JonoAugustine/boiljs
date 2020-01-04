# Boil

Configurable, Syncable, and Sharable boilerplate NPM project generator.

## Installing

``npm i -g boil``

---

## Getting Started

Boil can be used with your own configurations (called `Plates`) and soon with any public Plate as well!

To get started with your own plates, install boil globally and run it.
You will be presented with a list of options, select `new plate` to get
started. You can also use the `--new` or `-N` flags to skip the first menu.

Without `--new` or `-N`:

```nolang
$ boil
Welcome to Boil! What would you like to do?
  load plate
> new plate
  defaults
  (more options soon)
```

You will be brought to the plate creation process, asking you to fill in your
new plate with its default values (shown in order):

```nolang
Plate name: foo
tags: bar barring barrington
public [y/n]: y (currently not implemented!)
```

---

## Roadmap

- user logins
- syncronizing
  - Pubilcising local plates
- locally save public plates

---

## Data Modela

### User (remote)

```javascript
{
  userID: /* unique user ID */,
  username: /* unique username */,
  email: /* unique email */,
  password: /* hashed password */,
}
```

### Plate

Each `Plate` represents a `package.json` file, any fields can be omitted if a
default value exists in the user config.

```javascript
{
  userID: /* owning user ID (excluded if not remote) */,
  plateID: /*  unique plate ID  (excluded if not remote) */,
  name: /* name */,
  package: /* package.json template */,
  public: /* true if this plate is public (default=false)  */,
  tags: /* tags to categorize this plate */,
}
```

### Local Config

```javascript
{
  userID: /* user ID (if logged in) */,
  token: /*  30-day JWT (if logged in) */,
  defaults: {
    author: /* Default author */,
    license: /* Default license */,
    version: /* Initial version string, automatically set to '1.0.0' */,
    homepage: /* Homepage URL */,
    scripts: { /* Default Scripts */ },
    dependencies: /* Default Dependencies */ ,
    devDependencies: /* Default Dev Dependencies */ ,
    main: /* Default main field */,
  },
  plates: {
    plateID: { ...plate }
  }
}
```
