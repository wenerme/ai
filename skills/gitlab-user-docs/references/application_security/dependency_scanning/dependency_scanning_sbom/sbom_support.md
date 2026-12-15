# SBOM support

The CycloneDX SBOMs that GitLab reads, how it reads their packages, dependency graph, and vulnerabilities, and the special cases and limits that apply.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed
- Status: Beta

- [Introduced](https://gitlab.com/groups/gitlab-org/-/epics/14760) in GitLab 19.6 [with a feature flag](../../../../administration/feature_flags/_index.md) named `third_party_sbom_support`. Disabled by default.
- [Changed](https://gitlab.com/gitlab-org/gitlab/-/issues/645598) to [beta](../../../../policy/development_stages_support.md#beta) in GitLab 19.7.

> [!flag]
> The availability of third-party SBOM support is controlled by a feature flag.
> For more information, see the history.

GitLab reads the CycloneDX Software Bill of Materials (SBOM) documents that a CI/CD job uploads as a [`cyclonedx` report](../../../../ci/yaml/artifacts_reports.md#artifactsreportscyclonedx).
GitLab lists the packages of an SBOM in the [dependency list](../../dependency_list/_index.md) and shows vulnerabilities in the [vulnerability report](../../vulnerability_report/_index.md).

GitLab supports the CycloneDX `specVersion` values 1.4 to 1.7, and it checks every report against the schema of its version.
GitLab rejects an SBOM that fails the check, and the error shows in the  alert.
GitLab never changes an SBOM to make it pass.

## What GitLab reads from an SBOM

GitLab reads and uses a field when its value changes what GitLab stores, shows, or exports.
GitLab reads and uses every field in the following table.
The pipeline export is the CycloneDX export that you create for a pipeline with the
[dependency list export API](../../../../api/dependency_list_export.md).

| Field | Description |
|-------|-------------|
| `components[].type` | GitLab lists a component of type `library`, reads a third-party component of type `framework` as a library, and skips any other type. For more information, see [special cases](#special-cases-and-defaults). |
| `components[].name`, `components[].version` | GitLab shows the name when the component has no `purl`, or when the `purl` type is `apk`, `deb`, or `rpm`. Otherwise, GitLab shows the namespace and name of the `purl`. GitLab shows the version as written. |
| `components[].purl` | The `purl` type must be one of the [supported types](#package-manager-defaults). GitLab skips a component with another type, or with a package URL that GitLab cannot parse. |
| `components[].licenses` | When license scanning for CycloneDX files is enabled and the [license information source](../../../compliance/license_scanning_of_cyclonedx_files/_index.md#configure-license-information-source) for the project is the SBOM, GitLab reads `expression`, `license.id`, `license.name`, and `license.url` of a component that has a `purl`, and shows their values. |
| `components[].properties` | Each tool records the file location of a package in a property of its own. GitLab reads the properties in [properties of a component](#properties-of-a-component) and the `gitlab:` properties that its analyzers write. |
| `components[].bom-ref`, `dependencies[].ref`, `dependencies[].dependsOn` | `bom-ref` links the component to the entries of `dependencies`. `ref` names the component that lists dependencies, and GitLab stores that component as a parent of each package in its `dependsOn` list. |
| `vulnerabilities` | GitLab reads the fields in [the fields of a finding](#the-fields-of-a-finding). |
| `components` | GitLab reads each entry of the top-level array, and not a component that is nested in another component. |
| `metadata.component` | GitLab reads `bom-ref`, `name`, and `type`, and reads the component as a root of the dependency graph when all three are present. It reads no other field of a third-party SBOM. |
| `metadata.properties` | A property with a name that starts with `gitlab:` marks the SBOM as a GitLab analyzer SBOM. GitLab copies the properties into the pipeline export. |
| `metadata.tools`, `metadata.authors` | GitLab copies the values into the pipeline export. It reads the name, version, and vendor of the tool as the scanner of the findings, and does not use them to recognize an SBOM. |
| `bomFormat`, `specVersion` | The values must be `CycloneDX` and `1.4`, `1.5`, `1.6`, or `1.7`. `specVersion` selects the schema that checks the SBOM. |

## How each attribute is used

The dependency list shows the name and version from the component and its package URL, the path from the file location, and the parents from the dependencies.
The link to the manifest or lockfile in your repository exists only where the SBOM records a file location, as the special cases describe.

The vulnerability report shows a finding from a third-party SBOM at the path and with the name of the affected package.
A `vulnerabilities` entry affects a package through the `bom-ref` of the component, or through a package URL with no version that only one component has.
[Continuous vulnerability scanning](#continuous-vulnerability-scanning) matches advisories to a package by the type and name of the package URL and the `version` of the component.

## GitLab analyzer SBOMs

GitLab identifies the writer of an SBOM from `metadata.properties` only, whatever tool name `metadata.tools` records.
An SBOM with a property whose name starts with `gitlab:` is a GitLab analyzer SBOM.

GitLab reads the packages and the dependency graph of a GitLab analyzer SBOM from the SBOM, with the path and package manager that the analyzer records.
GitLab reads the vulnerabilities from the security report of the analyzer job, not from the SBOM.
For more information, see [understanding the results](_index.md#understanding-the-results).
For the properties that GitLab analyzers write, see the [GitLab CycloneDX property taxonomy](../../../../development/sec/cyclonedx_property_taxonomy.md).
To bring your own SBOM, see [bringing your own SBOM](_index.md#bringing-your-own-sbom).

## Third-party SBOMs

An SBOM with no `gitlab:` property in `metadata.properties` is a third-party SBOM,
which includes an SBOM that has `gitlab:` properties only on its components.
GitLab reads the packages and the dependency graph of a third-party SBOM from the SBOM.
It reads the properties that common generators write on a best-effort basis, as
[additional handling for common generators](#additional-handling-for-common-generators) lists.
GitLab reads the vulnerabilities from the `vulnerabilities` entries of the SBOM.

### Packages and dependency graph

- Packages, package managers, and dependency paths of third-party SBOMs [introduced](https://gitlab.com/groups/gitlab-org/-/epics/14760) in GitLab 19.7 [with a feature flag](../../../../administration/feature_flags/_index.md) named `third_party_sbom_support`. Disabled by default.

GitLab lists each library once for every file that the SBOM records for it, with the version,
the package manager, and the parents of the package.
GitLab applies a fixed default when the SBOM records no value. For the defaults, see [special cases](#special-cases-and-defaults).

GitLab does not detect which third-party tool wrote the SBOM.
It reads the properties that common generators record by property name, whichever tool wrote them.
In addition to the fields that GitLab reads from every SBOM, these properties give the file location and the package manager, as additional handling for common generators lists.

The path of a package is the file that the SBOM records for it, without the leading slash.
The package manager is the one that a generator records in a property that GitLab reads.
Every other package, and a package with a recorded type that GitLab cannot map to a package manager, gets the default of its package URL type.
The filename never decides the package manager.

The  column shows 20 package managers: `bundler`, `yarn`, `npm`, `pnpm`, `bun`, `maven`, `composer`, `pip`, `conan`, `go`, `nuget`, `sbt`, `gradle`, `pipenv`, `poetry`, `setuptools`, `apk`, `conda`, `pub`, and `cargo`.
Any other value, for example `uv`, `swift`, `cocoapods`, or `apt`, shows as .

Every tool lists the dependencies of a package in `dependencies`, and GitLab reads the component in `ref` as a parent of each package in its `dependsOn` list.
A package that a library lists keeps that library as its parent.

A package is direct when `metadata.component`, or a component that is not a library, lists it in `dependencies`.
`metadata.component` counts only when it has a `bom-ref`, a `name`, and a `type`.
The  column shows  next to the path of a direct package.
A direct package is not necessarily a package that your project declares.

### Additional handling for common generators

GitLab reads additional properties of common generators on a best-effort basis.
A generator that writes none of these properties gets the default handling: the default location, the default of the package URL type, the packages that `metadata.component` lists as direct packages, and the `vulnerabilities` array when it writes one.
GitLab does not check the version of a generator.
The "Tested with" column gives the version that GitLab tested on small sample projects.

| Generator | Tested with | File location | Package manager | Direct packages | Vulnerabilities |
|-----------|-------------|---------------|-----------------|-----------------|-----------------|
| Trivy | 0.74.0 | `aquasecurity:trivy:FilePath` on a package that Trivy found as an installed file, usually in an image scan, for example a `.jar` file or a `package.json` file in `node_modules`. It takes precedence. For other packages, the name of the manifest component, which is the path of the file, when the `dependencies` of that component reach the package directly or through other packages. | The value of `aquasecurity:trivy:PkgType`, mapped to a GitLab package manager. | The packages that a manifest component lists. For a module of a Maven or Gradle build, the component lists the module, so the module is direct and its packages are not. In an image scan, the packages that the component of type `operating-system` lists. | The `vulnerabilities` entries (`--scanners vuln`). Trivy lists the ratings alphabetically by source name, so the first rating is the one of the source that sorts first. |
| Syft | 1.52.0 | `syft:location:0:path`. Syft records `syft:location:N:path` for each location, and GitLab reads the first only. | The default of the package URL type. Syft records an ecosystem, for example `python`, in `syft:package:type`, which GitLab does not read. | None. `metadata.component` has the type `file` and lists no package. | None. |
| Grype | 0.119.0 | The same as Syft. | The same as Syft. | None. `metadata.component` lists no package. | The `vulnerabilities` entries. |
| cdxgen | 13.0.1 and 12.7.0 | Every value of `internal:SrcFile` in version 13 or `SrcFile` in version 12. | The default of the package URL type. cdxgen records no package manager. | The packages that `metadata.component` lists. | None. The OWASP dep-scan tool adds a `vulnerabilities` array to a cdxgen SBOM, which GitLab reads. |

### Vulnerabilities

- Findings from the `vulnerabilities` entries of a third-party SBOM [introduced](https://gitlab.com/groups/gitlab-org/-/epics/14760) in GitLab 19.7 [with a feature flag](../../../../administration/feature_flags/_index.md) named `third_party_sbom_support`. Disabled by default.

GitLab creates one finding for each package that a `vulnerabilities` entry affects, at the path of that package.
It shows the findings in the vulnerability report, the pipeline security tab, and the merge request widget, next to the findings of GitLab scanners.
GitLab does not look the package up in its advisory database for these findings.
It stores the findings of one job and one scan type, for example dependency scanning, as one scan, and the SBOMs of one tool in one job give one scan.

In addition to the fields that GitLab reads from every entry, additional handling for common generators lists which common generators record `vulnerabilities` entries and how they order their ratings.

#### The fields of a finding

An entry affects a component when its `affects` reference is the `bom-ref` of the component, or a package URL with no version that only one component has.

| Finding field | Taken from the entry |
|---------------|----------------------|
| Identifier | The `id`. The type is the text before the first dash, in lowercase, so `PYSEC-2023-74` has the type `pysec`. |
| Title | `<id> in <package>`. |
| Description, solution | `description` and `recommendation`. |
| Links | The distinct `advisories` URLs. GitLab does not limit their number. |
| Severity, Common Vulnerability Scoring System (CVSS) vector | The `ratings`, as the next section describes. |

GitLab uses only `id`, `description`, `recommendation`, `advisories[].url`, `affects[].ref`, and the `severity`, `vector`, and `source.name` of each entry in `ratings`.
It takes no identifier from `references` or from the advisory URLs, and it uses no other field, including `analysis`, `affects[].versions`, `cwes`, the `source` of the entry, `published`, and `references`.

#### Severity and CVSS vector

GitLab reads the severity that the SBOM records in the `ratings` of an entry, and it does not calculate one from a score or a vector.
When an entry has several ratings, GitLab uses the first rating that records a severity.
GitLab stores one CVSS vector on the vulnerability of the finding: the vector of that rating, with the name of the rating source as the vendor.

#### The scanner

The scanner name is the tool name that the SBOM records in `metadata.tools`, as written.
The API and the  filter identify the scanner by its external ID, which is `cyclonedx-` followed by the lowercase tool name.
The vendor is the first of the manufacturer name, supplier name, author, and vendor that the tool records.
The  filter lists `name (vendor)`, for example `trivy (Aqua Security Software Ltd.)` or `cdxgen (Third party)`.
The vulnerability report shows the scanner name under , and the details page of a finding lists it as .

#### Findings of GitLab and of third-party tools

GitLab treats two findings as one finding when they have the same report type, first identifier, location, and project.
The scanner is not part of that identity.

What happens when a GitLab scanner and a third-party tool report the same vulnerability depends on where the reports run.

In different pipelines, GitLab keeps two findings, because the first identifier of a GitLab finding is the GitLab identifier and the first identifier of a Trivy finding is the Common Vulnerabilities and Exposures (CVE) identifier.
Each finding keeps the severity and the dismissal of its own scanner, and the  filter and the  column tell them apart.

In one pipeline, GitLab lists the finding of the GitLab scanner and not the third-party duplicate, when the two share an identifier that names one vulnerability, such as a CVE, GitHub Security Advisory (GHSA), or GitLab advisory identifier, at the same file and package name.
GitLab does not compare the version.
It compares only findings of CycloneDX reports, so a finding of a `dependency_scanning` report, for example the report of the Gemnasium analyzers, is never a duplicate of a third-party finding.
For more information, see [vulnerability deduplication](../../detect/vulnerability_deduplication.md).

In a pipeline with a third-party scan and no GitLab scan, a third-party finding and a GitLab finding with the same first identifier at the same file and package are one finding.
That finding takes the severity, text, and scanner of the later scan.
The next GitLab scan that reports the finding writes it again.
The finding keeps its dismissal and its links to issues and merge requests.
In every other case, a third-party upload does not change a finding that a GitLab scan created.

Two third-party tools with the same first identifier at one file and package share one finding that follows the tool that scanned last.
When that tool omits the entry, the finding shows as no longer detected, even when the other tool reports it, and it reopens when a tool reports the entry again.

#### Continuous vulnerability scanning

In addition to the findings of a report that a pipeline generates, [continuous vulnerability scanning](../../continuous_vulnerability_scanning/_index.md) contributes findings.
When the advisory database updates, it checks every row of a third-party SBOM that has a path, a version, and a package URL type that the database covers.
The check runs whether or not the SBOM has `vulnerabilities` entries, and the default location counts as a path.
The check creates findings with the scanner `GitLab SBoM Vulnerability Scanner` and the vendor GitLab, so a generic SBOM can gain findings that its file does not list.
When a Trivy finding exists first, the check adds a second finding for the same vulnerability, with the GitLab identifier as its first identifier.

The findings of the check resolve in the same way as the findings of a pipeline report: a finding shows as  only when a later scan of the same scanner on the default branch omits it.
For that reason, when a project switches scanners, the findings of the scanner that stopped stay open beside those of the scanner that runs.

The project setting  turns the check off for all dependency scanning rows of the project, including the rows of GitLab analyzer SBOMs.

#### The merge request widget, policies, and totals

##### The merge request widget

The widget compares the findings of the merge request pipeline with those of the latest pipeline on the target branch by identity.
A finding that only the target branch pipeline has shows as fixed, and one that only the merge request pipeline has shows as new.
Each list shows at most 25 findings, so a vulnerability that two scanners report takes two places.

A third-party job that runs only on the default branch makes its findings show as fixed in every merge request.
A job that runs only in merge request pipelines makes all of its findings new, so run the job in both to compare correctly.

##### Approval policies

An approval policy counts both findings of a vulnerability that two scanners report, including the duplicate that the lists hide.
The policy names a scan type, so it cannot select or exclude a scanner, and a third-party finding gates a merge request like any dependency scanning finding.

The attributes `dependency_change` and `dependency_type` do not apply to a third-party finding: `introduced` matches every finding, `unchanged` matches none, and `direct` or `transitive` keeps all.
For more information, see [filter dependency scanning findings by dependency change](../../policies/merge_request_approval_policies.md#filter-dependency-scanning-findings-by-dependency-change).

The check for a removed scan compares scan types, so it does not flag a merge request that removes the GitLab dependency scanning job while a third-party scan stays.

[Scan execution policies](../../policies/scan_execution_policies.md) have no behavior that is specific to third-party SBOMs.

##### The dependency list and totals

GitLab links a finding to the row of the dependency list that has the same package name, version, and path, as it does for the findings of its own scanners.
The row counts the open findings of every scanner at that path.
Totals, the risk score, the history chart, exports, and the APIs count each finding, so a vulnerability that two scanners report counts twice.

## Upload an SBOM from a CI/CD job

Upload an SBOM from a CI/CD job to list its packages in the dependency list and,
when the SBOM records vulnerabilities, to create findings.

On a plan without dependency scanning, container scanning, or license scanning, GitLab does not ingest the SBOM.

Prerequisites:

- The Developer, Maintainer, or Owner role for the project.

To upload an SBOM from a CI/CD job:

1. In your `.gitlab-ci.yml` file, add a job that generates a CycloneDX JSON SBOM of version 1.4, 1.5, 1.6, or 1.7
   and uploads it as a `cyclonedx` report.
   The SBOM must pass the CycloneDX schema.
   This example uses the official Trivy image:

   ```yaml
   third_party_sbom:
     image:
       name: docker.io/aquasec/trivy:0.74.0
       entrypoint: [""]
     script:
       - trivy fs --scanners vuln --format cyclonedx --output trivy-sbom.cdx.json .
     artifacts:
       reports:
         cyclonedx: trivy-sbom.cdx.json
   ```

1. Run a pipeline on the default branch, and wait until the job that uploads the SBOM succeeds.
1. In the top bar, select  and find your project.
1. In the left sidebar, select  > .
   The list shows the packages of the SBOM in the latest default branch pipeline.

To use a different tool, replace the `script` line with the command of that tool.
To get findings, the tool must record `vulnerabilities` entries, and the job must upload no `dependency_scanning` report, as the special cases describe.

## Special cases and defaults

GitLab applies the default location, the path `3rd Party Input File Path Unknown`, to a package that has no recorded file, and the default of the package URL type to a package that has no recorded package manager.

### Component ingestion

GitLab handles the ingestion of components and the dependency graph in the following way.

#### Which SBOM GitLab reads

An SBOM with a `specVersion` outside 1.4 to 1.7 is not supported, for example the SBOMs of cargo-cyclonedx 0.5.9, which declare 1.3.
An SBOM with some `gitlab:` properties in `metadata.properties`, but not all that GitLab requires, is a GitLab analyzer SBOM, and the  alert shows the entry `Required GitLab CycloneDX properties are missing`.

When a GitLab analyzer SBOM and a third-party SBOM come from different pipelines, the pipeline that is ingested last replaces the rows of the earlier one.
To keep both sets of rows, upload both SBOMs in one pipeline, which includes its child pipelines.

#### File location

A package with no recorded file is listed at the default location, including the packages of a generic CycloneDX SBOM and a library with no package URL.
A package at the default location shows  in the  column with no link, and a finding for it has no link to a file.
When the SBOM records no file for a package that your project declares in two files, one row is listed at the default location.

A package that the SBOM records at several files is a row at each file, and none is hidden even when a lockfile lists the package.
A package that the SBOM lists twice at one file is one row.

A parent manifest that only lists modules, for example a Maven `pom.xml`, is listed as the SBOM records it.
Trivy or cdxgen records such a manifest as a file of the packages of its modules.
A Maven module that an SBOM lists as a package of itself is listed the same way.

#### Paths

A path of more than 1024 characters is dropped.
The other paths of the package are kept, the package is listed at the default location when no path is left, and a log line gives the number of affected packages.

When `metadata.component` has exactly the type `container`, the paths are read as paths inside the image and stored.
They get no link and show  in the  column.
The details page of a finding at such a path links to a file of the repository that does not exist.
When an SBOM records a type other than `container` for an image, the paths are not recognized as paths inside an image, and each path gets a link.

#### Which components GitLab lists

A component with a type other than `library` or `framework`, which includes `application`, `file`, and `operating-system`, or with a package URL of an unsupported type, gets no row and no message.
The log line `Skipped third-party SBOM component` gives the count for each reason.
A component with a package URL that cannot be parsed gets no row, and the log line `Skipped SBOM component with invalid PURL` is written.

A Trivy component of the type `application` that stands for a manifest is skipped, and the packages of that component are listed.
A component of the type `framework`, which cdxgen writes for ordinary libraries, is read as a library.

A library with a package URL of the type `apk`, `rpm`, `deb`, `cbl-mariner`, or `wolfi` gets a row with no path, and the  column shows .

#### Package manager

An operating system package that records `aquasecurity:trivy:PkgType`, as Trivy does, gets the package manager that GitLab maps that type to.
A Syft or cdxgen SBOM records none, so the package has no package manager.

A package with no recorded package manager gets the default of its package URL type.
The default is stored as if the SBOM had recorded it, and it can be wrong for your tool.

#### Direct packages

An SBOM with no `metadata.component` and no non-library component that lists packages has no direct package.

### Vulnerability ingestion

GitLab handles the ingestion of vulnerabilities in the following way.

#### Entries

An entry with no `id`, an `id` longer than 64 characters, or an `id` with a control character or `NUL` gets no finding.
A CVE `id` longer than 24 characters has the whole `id`, in lowercase, as the type of its identifier.

A title longer than 255 characters is cut to 255 characters.
A link is used when its URL has at most 2048 characters, has no `NUL` character, and matches `^(https?|ftp)://.+`.
A `description` is used when it has at most 15000 characters and no `NUL` character, and a `solution` when it has at most 7000 characters and no `NUL` character, and neither is cut.
The finding is kept when a link, a `description`, or a `solution` is not used.

#### Affected packages

An entry with no `affects`, with no reference that names a component, or with a reference that is not a valid package URL gets no finding.
An entry that affects a package whose package URL type dependency scanning does not cover, which includes an operating system package, or a library with no package URL, gets no finding.

A reference with no version, when several components have that package, gets no finding.
A package that one component records at several files counts as one component.

An entry with the `analysis` value `not_affected` or `false_positive`, or with `affects[].versions`, gets a finding at the version of the component, whatever range the entry lists.
An entry that affects a package that the SBOM records at several files gets a finding at each file, so the same vulnerability can show a second time at a parent manifest.
An entry that affects a package that the SBOM lists at two versions at one file gets one finding, because the location of a finding has the file and the package name and no version.

#### Ratings

A severity counts in any letter case.
The severity comes from the first rating with a severity of `info`, `low`, `medium`, `high`, or `critical`, so a rating with no severity, or with a severity such as `none` or `unknown`, does not count.
A finding with no such rating has the severity unknown.

The vector is the vector of the rating that gave the severity when it is valid, and otherwise the first valid vector of another rating, even one with only a score.
A rating source name that is missing, is longer than 255 characters, or has a `NUL` character gives the vector the vendor `Unknown`.

#### Scanner

`metadata.tools` that names no tool or several tools, or a tool name that is longer than 255 characters or has a `NUL` character, gives the scanner `Unnamed CycloneDX SBOM tool` with the external ID `cyclonedx-unnamed`.
A tool that records no manufacturer name, supplier name, author, or vendor, or a vendor that is longer than 255 characters or has a `NUL` character, gives the vendor `Third party`.

#### Jobs and scans

When one job uploads the SBOMs of several tools, only the tool whose external ID sorts first among the SBOMs with a `vulnerabilities` array creates findings.
A job that uploads a GitLab analyzer SBOM stores only the GitLab findings.
A job that has a `dependency_scanning` report and a CycloneDX report stores no scan from the SBOM, so no `vulnerabilities` entry gives a finding, and the SBOM gives its rows.

An SBOM with an empty `vulnerabilities` array stores a scan with no findings, and the findings of that tool that the SBOM no longer lists show as .
An SBOM with no `vulnerabilities` array stores no scan, so nothing shows as no longer detected.
A tool that omits the array when it finds nothing leaves its earlier findings open.

When GitLab leaves out a field or ignores the entries of a second tool, the job artifact gets one log line, `Left out values and entries of third-party SBOM`, with the project, the pipeline, the job artifact, and the count of each field left out.

## Known issues

A vulnerability that a GitLab scanner and a third-party tool report in different pipelines is two findings, each with its own severity and dismissal.
Two third-party tools with the same first identifier at one file and package share one finding.
For more information, see [findings of GitLab and of third-party tools](#findings-of-gitlab-and-of-third-party-tools).

Continuous vulnerability scanning adds its own finding beside a third-party finding that came first, and the findings of a scanner that stops running stay open.

GitLab reads only the first location of a Syft or Grype package, and no package of a Syft or Grype SBOM is direct, as additional handling for common generators lists.
GitLab does not read `scope`, so it marks no development dependency.

## Reference

### Properties of a component

GitLab reads these properties of a component.
For each package, it checks the properties of Syft and Grype, then those of cdxgen, then those of Trivy, and uses the first that records a value.

| Property | Written by | Classification | Description |
|----------|------------|----------------|-------------|
| `syft:location:0:path` | Syft, Grype | Read and used | GitLab reads the value as the path of the package. |
| `internal:SrcFile`, `SrcFile` | cdxgen | Read and used | GitLab reads each value as the path of a file that declares the package. |
| `aquasecurity:trivy:Class` | Trivy | Read and used | The value `lang-pkgs` on a component of type `application` with no `purl` marks the component as a manifest. The name of the component is the path of the file. |
| `aquasecurity:trivy:FilePath`, `aquasecurity:trivy:PkgType` | Trivy | Read and used | GitLab reads the values as the path and the package manager of the package. |
| `aquasecurity:trivy:SrcName` | Trivy | Read and used | GitLab reads the value as the source package of an operating system package. |
| `aquasecurity:trivy:PkgID`, `SrcVersion`, `SrcRelease`, `SrcEpoch`, `Modularitylabel`, `LayerDigest`, `LayerDiffID` | Trivy | Read and ignored | GitLab reads the values, and nothing uses them. |

### Manifest and lockfile names

The table lists the names of the files that each tool recorded as the location of packages in the sample projects.
A tool can record other names for other projects, and `Not sampled` means that GitLab did not run the tool on a project of that type.
cdxgen records no file for the sample Pipenv project, so GitLab lists its packages at the default location.

| Package URL type | Trivy | Syft | Grype | cdxgen |
|------------------|-------|------|-------|--------|
| `cargo` | `Cargo.lock` | `Cargo.lock` | Not sampled | `Cargo.lock` |
| `composer` | `composer.lock` | `composer.lock` | Not sampled | `composer.lock` |
| `gem` | `Gemfile.lock` | `Gemfile.lock` | Not sampled | `Gemfile.lock` |
| `golang` | `go.mod` | `go.mod` | Not sampled | `go.mod` |
| `maven` | `pom.xml`, `gradle.lockfile` | `pom.xml` | `pom.xml`, `gradle.lockfile` | `pom.xml` |
| `npm` | `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml` | `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml` | `package-lock.json` | `package-lock.json`, `yarn.lock`, `pnpm-lock.yaml`, `package.json` |
| `nuget` | `packages.lock.json` | `packages.lock.json` | Not sampled | `packages.lock.json`, `.csproj` files |
| `pypi` | `uv.lock`, `requirements.txt`, `poetry.lock`, `Pipfile.lock` | `uv.lock`, `requirements.txt`, `poetry.lock`, `Pipfile.lock` | `uv.lock`, `requirements.txt`, `poetry.lock` | `pyproject.toml`, `requirements.txt` |

### Package manager defaults

GitLab supports the following package URL types, with these default package managers:

| Package URL type | Default package manager |
|------------------|-------------------------|
| `cargo`          | `cargo`                 |
| `composer`       | `composer`              |
| `conan`          | `conan`                 |
| `conda`          | `conda`                 |
| `gem`            | `bundler`               |
| `golang`         | `go`                    |
| `maven`          | `maven`                 |
| `npm`            | `npm`                   |
| `nuget`          | `nuget`                 |
| `pub`            | `pub`                   |
| `pypi`           | `pip`                   |
| `swift`          | `swift`, which shows as  |
| `apk`, `rpm`, `deb`, `cbl-mariner`, `wolfi` | None |

The default applies whatever tool built the project: a `pypi` package from Poetry or uv shows `pip`, an `npm` package from yarn or pnpm shows `npm`, and a `maven` package from Gradle shows `maven`.
A Trivy SBOM records the type, so a Poetry project shows `poetry`.

GitLab maps the Trivy types with the map that it uses for other Trivy SBOMs.
For example, `jar` and `pom` give `maven`, `python-pkg` gives `pip`, `gobinary` and `gomod` give `go`, and `alpine` gives `apk`.
The Trivy types of operating systems, for example `debian`, `ubuntu`, `redhat`, or `amazon`, map to `apt`, `dnf`, or `yum`, and the dependency list shows them as .

## Related topics

- [Dependency scanning by using SBOM](_index.md)
- [Troubleshooting dependency scanning SBOM analyzer](troubleshooting_ds_sbom_analyzer.md)
