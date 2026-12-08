# Testing PHP projects

- Tier: Free, Premium, Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated

Build PHP projects with GitLab CI/CD using these basic instructions.

Two testing scenarios are covered: using the Docker executor and
using the Shell executor.

## Test PHP projects using the Docker executor

Use the official [PHP Docker image](https://hub.docker.com/_/php) from Docker Hub to test PHP projects
against different PHP versions without manually configuring each system.

As with every job, you need to create a valid `.gitlab-ci.yml` describing the
build environment.

First, specify the PHP image that is used for the job process.
For more information about what an image is, see
[Using Docker images](../docker/using_docker_images.md#what-is-an-image).

Start by adding the image to your `.gitlab-ci.yml`:

```yaml
image: php:8.5
```

The official images are great, but they lack a few testing tools.
You need to first prepare the build environment. To achieve this,
create a script that installs all prerequisites before the actual testing begins.

Create a `ci/docker_install.sh` file in the root directory of your
repository with the following content:

```shell
#!/bin/bash

set -xe

# Install git (the php image doesn't have it) which is required by composer
apt-get update -yqq
apt-get install git -yqq

# Install phpunit, the tool that you will use for testing
curl --location --output /usr/local/bin/phpunit "https://phar.phpunit.de/phpunit.phar"
chmod +x /usr/local/bin/phpunit

# Install mysql driver
# Here you can install any other extension that you need
docker-php-ext-install pdo_mysql
```

The official PHP Docker image provides the `docker-php-ext-install` script.
Use it to install PHP extensions.

Now that you have created the script with the prerequisites for your build
environment, you can add it to `.gitlab-ci.yml`:

```yaml
before_script:
  - bash ci/docker_install.sh > /dev/null
```

Run the tests with `phpunit`:

```yaml
test:app:
  script:
    - phpunit --configuration phpunit_myapp.xml
```

Commit your files and push them to GitLab to run your tests.

The final `.gitlab-ci.yml` should look similar to this:

```yaml
default:
  # Select image from https://hub.docker.com/_/php
  image: php:8.5
  before_script:
    # Install dependencies
    - bash ci/docker_install.sh > /dev/null

test:app:
  script:
    - phpunit --configuration phpunit_myapp.xml
```

### Test against different PHP versions in Docker builds

To test against multiple versions of PHP, add another job
with a different Docker image version. The runner does the rest:

```yaml
default:
  before_script:
    # Install dependencies
    - bash ci/docker_install.sh > /dev/null

# Test PHP 8.4
test:8.4:
  image: php:8.4
  script:
    - phpunit --configuration phpunit_myapp.xml

# Test PHP 8.5
test:8.5:
  image: php:8.5
  script:
    - phpunit --configuration phpunit_myapp.xml
```

The `docker_install.sh` script installs the latest PHPUnit release, which might not support
older PHP versions.

### Custom PHP configuration in Docker builds

To customize your PHP environment, copy your `.ini` file into `/usr/local/etc/php/conf.d/`
with a `before_script` action. The `.ini` file (`my_php.ini` in this example) must be in the
root directory of your repository:

```yaml
before_script:
  - cp my_php.ini /usr/local/etc/php/conf.d/test.ini
```

## Test PHP projects using the Shell executor

The shell executor runs your job in a terminal session on your server. To test
your projects, you must first ensure that all dependencies are installed.

For example, on a Debian server, first update the cache, and then install
`phpunit` and `php-mysql`:

```shell
sudo apt-get update -y
sudo apt-get install -y phpunit php-mysql
```

Next, add the following snippet to your `.gitlab-ci.yml`:

```yaml
test:app:
  script:
    - phpunit --configuration phpunit_myapp.xml
```

Finally, push to GitLab and let the tests begin!

### Test against different PHP versions in Shell builds

You can use [phpenv](https://github.com/phpenv/phpenv) to manage different versions of PHP,
each with its own configuration. Use phpenv when testing PHP projects
with the Shell executor.

Install phpenv on your build machine under the `gitlab-runner`
user by following the [phpenv installation guide](https://github.com/phpenv/phpenv#installation).

You can also configure the PHP environment with phpenv:

```shell
phpenv config-add my_config.ini
```

**Important note**: It seems `phpenv/phpenv`
 [is abandoned](https://github.com/phpenv/phpenv/issues/57). There is a fork
 at [`madumlao/phpenv`](https://github.com/madumlao/phpenv) that tries to bring
 the project back to life. [`CHH/phpenv`](https://github.com/CHH/phpenv) also
 seems like a good alternative. Picking any of the mentioned tools works
 with the basic phpenv commands. Guiding you to choose the right phpenv is out
 of the scope of this tutorial.*

### Install custom extensions

Because this is a bare installation of the PHP environment, you might need
some extensions that are not present on the build machine.

To install additional extensions, execute:

```shell
pecl install <extension>
```

Do not add this command to `.gitlab-ci.yml`.
Run it once on the build machine to set up the build environment.

## Extend your tests

The following examples show how to install dependencies with Composer
and how to run your tests with a different tool.

### Using Composer

The majority of the PHP projects use Composer for managing their PHP packages.
To execute Composer before running your tests, add the following to your
`.gitlab-ci.yml`:

```yaml
# Composer stores all downloaded packages in the vendor/ directory.
# Do not use the following if the vendor/ directory is committed to
# your git repository.
default:
  cache:
    paths:
      - vendor/
  before_script:
    # Install composer dependencies
    - curl --silent --show-error "https://composer.github.io/installer.sig" | tr --delete '\n' > installer.sig
    - php -r "copy('https://getcomposer.org/installer', 'composer-setup.php');"
    - php -r "if (hash_file('SHA384', 'composer-setup.php') === file_get_contents('installer.sig')) { echo 'Installer verified'; } else { echo 'Installer corrupt'; unlink('composer-setup.php'); } echo PHP_EOL;"
    - php composer-setup.php
    - php -r "unlink('composer-setup.php'); unlink('installer.sig');"
    - php composer.phar install
```

### Using `atoum`

Instead of PHPUnit, you can use any other tool to run unit tests. For example
you can use [`atoum`](https://github.com/atoum/atoum). Add `atoum/atoum` to the
development dependencies of your project with Composer, then run it in a job.

The `atoum` job requires the Composer `before_script` from the previous section,
which installs `atoum` into the `vendor/` directory:

```yaml
test:atoum:
  script:
    - vendor/bin/atoum
```

## Access private packages or dependencies

If your test suite needs to access a private repository, you need to configure
the [SSH keys](../jobs/ssh_keys.md) to clone it.

## Use databases or other services

Most tests need a running database.
If you use the Docker executor, define a [`service`](../services/_index.md)
to run the database in a linked container.

## Example project

The [Example PHP Project](https://gitlab.com/gitlab-examples/php)
runs on [GitLab.com](https://gitlab.com) using publicly available
[instance runners](../runners/_index.md).

Fork the project, commit, and push your changes.
An instance runner picks up the changes and starts the job.
