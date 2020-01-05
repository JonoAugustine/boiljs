# Boil

Configurable, Syncable, and Sharable boilerplate NPM project generator.

## Installing

``npm i -g boil``

---

## Getting Started

### Creating A Plate

Boil can be used with your own configurations (called `Plates`) and soon with any public Plate as well!

Let's get started by making a new `Plate`. First, let's ask Boil to make us a
template file with `template` or `T`:

```nolang
$ boil --template
```

Boil will create a new file called `.template.boil.json`, open up your
favorite text editor and take a look at it. Without any [defaults](#Setting-Defaults) set, it should
look like a normal `package.json` with some fields missing:

```json
{
  "version": "1.0.0",
  "description": "",
  "main": "index.js",
  "scripts": {
    "foo": "bar"
  },
  "author": "",
  "license": "ISC",
  "dependencies": {},
  "devDependencies": {}
}
```

Edit this file to your liking and then return to the command line.

Next we'll tell boil to ingest the template and it will ask for some setup
information. You can optionally pass in your own file, but it will look for
`.template.boil.json` by default. Using `read` or `-R`

```nolang
$ boil --read [file/path]
? Plate name: foo // The name should not have any spaces! use - or _
? Tags (separate by comma ','): bar, barrius mcbar, barring
? Make package public (anyone can see and download it)? y
? Delete Template? y
```

And that's it! You you just created your first Plate, which will be saved
locally and to the Boil database ([if you are logged in](#Syncronizing)).

### Loading a New Project from a Plate

Now that we have a Plate to work with, let's actually use it to make a new
boilerplate project!

To use local Plates all you need to do tell boil to load a template.

```nolang
$ boil a [plate-name]
```

If you leave out the `[plate-name]`, boil will search your local Plates
and let you choose from a list:

```nolang
$ boil a
? What Plate would you like to use?
> PlateA
  Plate-B
  Blate
  ...
```

Boil will make a new directory and setup the project `package.json`,
as well as an `index.js` if a `main` is specified. You can also set the name
of the folder to be created like so:

```nolang
$ boil a [plate-name] [folder-name]
```

## Setting Defaults

One of the best parts of Boiling is setting defaults to fill in your Plates!
Let's setup our defaults:

```nolang
$ boil <default|d>
```

---

## Roadmap

- user logins
- syncronizing
  - Pubilcising local plates
- locally save public plates
<a id="#FOOTER_!"></a>
- Better ingesting (waiting on an inquirer fix for gitbash)

---

## Data Modela

### User (remote)

```javascript
{
  userID: /* unique username ID */,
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
    useSrc: /* Use src/index.js */,
  },
  plates: {
    plateID: { ...plate }
  }
}
```
