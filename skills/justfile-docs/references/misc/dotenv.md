### Dotenv

#### Settings

If any of the `dotenv-load`, `dotenv-filename`, `dotenv-override`,
`dotenv-path`, or `dotenv-required` settings are set, `just` will try to load
environment variables for the current module from a file.

If `dotenv-path` is set, `just` will look for a file at the given path, which
may be absolute, or relative to the working directory.

The command-line option `--dotenv-path`, short form `-E`, can be used to set or
override `dotenv-path` at runtime.

If `dotenv-filename` is set, `just` will look for a file at the given path,
relative to the working directory and each of its ancestors.

The command-line option `--dotenv-filename`, short form `-F`, can be used to
set or override `dotenv-filename` at runtime.

If `dotenv-filename` is not set, but `dotenv-load` or `dotenv-required` are
set, `just` will look for a file named `.env`, relative to the working directory
and each of its ancestors.

`dotenv-filename` and `dotenv-path` are similar, but `dotenv-path` is only
checked relative to the working directory, whereas `dotenv-filename` is checked
relative to the working directory and each of its ancestors.

It is not an error if an environment file is not found, unless
`dotenv-required` is set.

The loaded variables are environment variables, not `just` variables, and so
must be accessed using `$VARIABLE_NAME` in recipes and backticks.

If `dotenv-override` is set, variables from the environment file will override
existing environment variables.

If `dotenv-command` is set, `just` runs it with the configured `shell` and loads
its standard output as an environment file.

This is useful for sourcing secrets from a secret manager or vault:

```just
set dotenv-command := 'sops -d .enc.env'
```

The command-line option `--dotenv-command` can be used to set or override
`dotenv-command` at runtime, and may be passed multiple times. Each value is
run as a command, with variables from later commands taking precedence over
variables from earlier commands.

For example, if your `.env` file contains:

```dotenv
# a comment, will be ignored
DATABASE_ADDRESS=localhost:6379
SERVER_PORT=1337
```

And your `justfile` contains:

```just
set dotenv-load

serve:
  @echo "Starting server with database $DATABASE_ADDRESS on port $SERVER_PORT…"
  ./server --database $DATABASE_ADDRESS --port $SERVER_PORT
```

`just serve` will output:

```console
$ just serve
Starting server with database localhost:6379 on port 1337…
./server --database $DATABASE_ADDRESS --port $SERVER_PORT
```

Variables in environment files loaded in parent modules are inherited by
submodules.

Environment files are loaded in submodules<sup>1.49.0</sup> and may override
variables defined in parent module environment files.

#### Attribute

The `[dotenv]`<sup>1.60.0</sup> recipe attribute can be used to load environment
variables for a single recipe.

The `path`<sup>1.60.0</sup> key accepts an expression that evaluates to a path
to a dotenv file:

```just
[dotenv(path=".env")]
foo:
  echo $VAR
```

The path may be absolute or relative, in which case it is evaluated relative to
the module's working directory. It is an error if the dotenv file does not
exist.

#### Syntax

Environment files are parsed and evaluated using a custom recursive descent
parser and evaluator. Prior to `just` 1.60.0, environment files were parsed and
evaluated by [dotenvy](https://github.com/allan2/dotenvy). The recursive descent
parser is in some cases stricter, so environment files which were accepted may
now be rejected.

```dotenv
# assign `value` to `FOO`
FOO=value

# values may be empty
EMPTY=

# `export` is accepted and ignored for shell compatibility
export EXPORT=value

# values may be followed by a comment
INLINE=value # comment

# `$NAME` evaluates to the value of `NAME`, which may be defined in the
# environment or earlier in the file
SUB=$FOO

# `${NAME}` may be used instead of `$NAME`
BRACE=${FOO}_suffix

# special characters are ignored in single-quoted values
SINGLE='two words # $FOOBAR \n'

# special characters may be used in double-quoted values
DOUBLE="${FOO} and \$"

# escape sequences may be used in unquoted and double-quoted values
ESCAPE=\'\"\$\ \\

# quoted values may span multiple lines
MULTILINE='hello
my friend'

# `${NAME:-FOO}` evaluates to `FOO` if `$NAME` is empty or undefined
DEFAULT=${UNDEFINED:-default}
```
