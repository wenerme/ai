---
date: "2021-07-20T00:00:00+00:00"
---

# Maven Package Registry

## Configure [Maven](https://maven.apache.org/install.html)

1. Add your token to [`settings.xml`](https://maven.apache.org/settings.html).

   ```xml
   <settings>
     <servers>
       <server>
         <id>gitea</id>
         <configuration>
           <httpHeaders>
             <property>
               <name>Authorization</name>
               <value>token {access_token}</value>
             </property>
           </httpHeaders>
         </configuration>
       </server>
     </servers>
   </settings>
   ```

2. Add the registry to `pom.xml`.

   ```xml
   <repositories>
     <repository>
       <id>gitea</id>
       <url>https://gitea.example.com/api/packages/{owner}/maven</url>
     </repository>
   </repositories>
   <distributionManagement>
     <repository>
       <id>gitea</id>
       <url>https://gitea.example.com/api/packages/{owner}/maven</url>
     </repository>
     <snapshotRepository>
       <id>gitea</id>
       <url>https://gitea.example.com/api/packages/{owner}/maven</url>
     </snapshotRepository>
   </distributionManagement>
   ```

| Parameter      | Description |
| -------------- | ----------- |
| `access_token` | [Personal access token](development/api-usage.md#authentication) |
| `owner`        | User or organization |

## Configure [Gradle](https://gradle.org/install/) (Groovy)

1. Add Gitea to `repositories` for dependencies.

   ```groovy
   repositories {
       maven { url "https://gitea.example.com/api/packages/{owner}/maven" }
   }
   ```

2. For uploads, set `publishing.repositories`.

   ```groovy
   publishing {
       repositories {
           maven {
               name = "Gitea"
               url = uri("https://gitea.example.com/api/packages/{owner}/maven")

               credentials(HttpHeaderCredentials) {
                   name = "Authorization"
                   value = "token {access_token}"
               }

               authentication {
                   header(HttpHeaderAuthentication)
               }
           }
       }
   }
   ```

## Publish a package

**Maven**

```shell
mvn deploy
```

**Gradle**

```shell
./gradlew publishAllPublicationsToGiteaRepository
```

For a prebuilt JAR, pass the POM to [`mvn deploy:deploy-file`](https://maven.apache.org/plugins/maven-deploy-plugin/deploy-file-mojo.html).

```shell
mvn deploy:deploy-file -Durl=https://gitea.example.com/api/packages/{owner}/maven -DrepositoryId=gitea \
    -Dfile=/path/to/package.jar -DpomFile=/path/to/pom.xml
```

| Parameter      | Description |
| -------------- | ----------- |
| `owner`        | Package owner |

Delete the release version before republishing the same artifact.

Gitea keeps all `-SNAPSHOT` builds unless an administrator limits them with [`RETAIN_MAVEN_SNAPSHOT_BUILDS`](../../administration/config-cheat-sheet.md#packages-packages).

## Install a package

### Maven

1. Add the dependency to `pom.xml`.

   ```xml
   <dependency>
     <groupId>com.test.package</groupId>
     <artifactId>test_project</artifactId>
     <version>1.0.0</version>
   </dependency>
   ```

2. Install the project.

   ```shell
   mvn install
   ```

### Gradle (Groovy)

Add the package to `dependencies`.

```groovy
implementation "com.test.package:test_project:1.0.0"
```

## Supported commands

```
mvn install
mvn deploy
mvn dependency:get
```
