---
date: "2020-01-16"
aliases:
  - /en-us/database-prep
---

# Database Preparation

SQLite needs no setup. Gitea also supports PostgreSQL 12+, MySQL 8.0+, MariaDB 10.4+ and MSSQL 2012 SP4+.

> **warning**: Switching database types can fail. Avoid SQLite if you expect significant growth.

> **note**: These steps assume Linux. For a remote database, install a matching client on the Gitea server.

Replace `giteadb` (database), `gitea` (user), `203.0.113.3` (database server) and `192.0.2.10` (Gitea server).
Use strong passwords for the database administrator and Gitea user. The examples use `gitea` as a placeholder.

## MySQL/MariaDB

1. For a remote database, set `bind-address` in `/etc/mysql/my.cnf`.

   ```ini
   [mysqld]
   bind-address = 203.0.113.3
   ```

2. Sign in as `root` on the database server.

   ```sh
   mysql -u root -p
   ```

3. Create the Gitea user.

   **Local**

   ```sql
   CREATE USER 'gitea'@'%' IDENTIFIED BY 'gitea';
   ```

   **Remote**

   ```sql
   CREATE USER 'gitea'@'192.0.2.10' IDENTIFIED BY 'gitea';
   ```

4. Create a UTF-8 database with a case-sensitive collation.

   ```sql
   CREATE DATABASE giteadb CHARACTER SET 'utf8mb4' COLLATE 'utf8mb4_bin';
   ```

5. Grant database access.

   **Local**

   ```sql
   GRANT ALL PRIVILEGES ON giteadb.* TO 'gitea';
   FLUSH PRIVILEGES;
   ```

   **Remote**

   ```sql
   GRANT ALL PRIVILEGES ON giteadb.* TO 'gitea'@'192.0.2.10';
   FLUSH PRIVILEGES;
   ```

6. Run `exit` and test from the Gitea server. Omit `-h 203.0.113.3` for a local database.

   ```sh
   mysql -u gitea -h 203.0.113.3 -p giteadb
   ```

## PostgreSQL

1. For a remote database, set `listen_addresses` in `postgresql.conf`.

   ```ini
   listen_addresses = 'localhost, 203.0.113.3'
   ```

2. On PostgreSQL 12 or 13, enable SCRAM-SHA-256 in `postgresql.conf` and restart PostgreSQL.

   ```ini
   password_encryption = scram-sha-256
   ```

3. Sign in as `postgres`.

   ```sh
   su -c "psql" - postgres
   ```

4. Create a login role and UTF-8 database. Set `LC_COLLATE` and `LC_CTYPE` to your locale.

   ```sql
   CREATE ROLE gitea WITH LOGIN PASSWORD 'gitea';
   CREATE DATABASE giteadb WITH OWNER gitea TEMPLATE template0 ENCODING UTF8 LC_COLLATE 'en_US.UTF-8' LC_CTYPE 'en_US.UTF-8';
   ```

5. Add the matching rule to `pg_hba.conf`.

   **Local**

   ```ini
   local    giteadb    gitea    scram-sha-256
   ```

   **Remote**

   ```ini
   host    giteadb    gitea    192.0.2.10/32    scram-sha-256
   ```

   :::note
   Put this rule before broader rules.
   :::

6. Restart PostgreSQL and test from the Gitea server.

   **Local**

   ```sh
   psql -U gitea -d giteadb
   ```

   **Remote**

   ```sh
   psql "postgres://gitea@203.0.113.3/giteadb"
   ```

## MSSQL

1. As an administrator, create a login, case-sensitive database and user.

   ```sql
   CREATE LOGIN gitea WITH PASSWORD = 'gitea';
   CREATE DATABASE giteadb COLLATE Latin1_General_CS_AS;
   GO
   USE giteadb;
   CREATE USER gitea FOR LOGIN gitea;
   ALTER ROLE db_owner ADD MEMBER gitea;
   GO
   ```

   To upgrade without `db_owner`, grant `db_ddladmin`, `db_datareader` and `db_datawriter`.
   Also enable snapshot reads as an administrator.

   ```sql
   ALTER DATABASE giteadb SET READ_COMMITTED_SNAPSHOT ON;
   ```

2. Test from the Gitea server.

   ```sh
   sqlcmd -S 203.0.113.3 -U gitea -d giteadb
   ```

## Database Connection over TLS

Use TLS on public networks. In `app.ini`, set `SSL_MODE` under `[database]` to `verify-full` for PostgreSQL or `true` for MySQL and MariaDB.

### Prerequisites

- Map both hostnames to their IP addresses in DNS or `/etc/hosts`.
- Get a server certificate from a trusted CA with `TLS Web Server Authentication`.
- Match the certificate's DNS subject alternative name to the hostname in `[database].HOST` (`db.example.com`).

### PostgreSQL TLS

For mutual TLS, use a client certificate from a trusted CA with `TLS Web Client Authentication`.
Use the database role as its common name.

1. Configure TLS in `postgresql.conf` on the database server.

   ```ini
   ssl = on
   ssl_ca_file = '/path/to/root.crt'
   ssl_cert_file = '/path/to/postgresql.crt'
   ssl_key_file = '/path/to/postgresql.key'
   ssl_min_protocol_version = 'TLSv1.2'
   ```

2. Restrict access to the files.

   ```sh
   chown postgres:postgres /path/to/root.crt /path/to/postgresql.crt /path/to/postgresql.key
   chmod 0600 /path/to/root.crt /path/to/postgresql.crt /path/to/postgresql.key
   ```

3. Replace Gitea's `pg_hba.conf` rule to require TLS and a valid client certificate.

   ```ini
   hostssl    giteadb    gitea    192.0.2.10/32    scram-sha-256    clientcert=verify-full
   ```

4. Restart PostgreSQL.
5. On the Gitea server, put the client certificate, key and server CA chain in the Gitea user's `~/.postgresql/`.

   :::note
   Use these filenames. `~` is the `git` user's home directory.
   :::

   ```sh
   chown git:git ~/.postgresql/postgresql.crt ~/.postgresql/postgresql.key ~/.postgresql/root.crt
   chmod 0600 ~/.postgresql/postgresql.crt ~/.postgresql/postgresql.key ~/.postgresql/root.crt
   ```

6. Test as the Gitea user.

   ```sh
   psql "postgres://gitea@db.example.com/giteadb?sslmode=verify-full"
   ```

### MySQL/MariaDB TLS

Only the server needs a certificate for [one-way TLS](https://github.com/go-gitea/gitea/issues/10828).

1. Configure TLS in `my.cnf` on the database server.

   ```ini
   [mysqld]
   ssl-ca = /path/to/ca.crt
   ssl-cert = /path/to/mysql.crt
   ssl-key = /path/to/mysql.key
   tls-version = TLSv1.2,TLSv1.3
   ```

2. Restrict access to the files and restart MySQL or MariaDB.

   ```sh
   chown mysql:mysql /path/to/ca.crt /path/to/mysql.crt /path/to/mysql.key
   chmod 0600 /path/to/ca.crt /path/to/mysql.crt /path/to/mysql.key
   ```

3. To use the Gitea server's hostname, replace `example.gitea` and recreate the user with `REQUIRE SSL`.

   ```sql
   DROP USER 'gitea'@'192.0.2.10';
   CREATE USER 'gitea'@'example.gitea' IDENTIFIED BY 'gitea' REQUIRE SSL;
   GRANT ALL PRIVILEGES ON giteadb.* TO 'gitea'@'example.gitea';
   FLUSH PRIVILEGES;
   ```

4. Add the CA chain to the system certificate store on both servers.
5. Test from the Gitea server.

   **MySQL**

   ```sh
   mysql -u gitea -h db.example.com -p --ssl-mode=VERIFY_IDENTITY --ssl-ca=/path/to/ca.crt
   ```

   **MariaDB**

   ```sh
   mariadb -u gitea -h db.example.com -p --ssl-verify-server-cert --ssl-ca=/path/to/ca.crt
   ```
