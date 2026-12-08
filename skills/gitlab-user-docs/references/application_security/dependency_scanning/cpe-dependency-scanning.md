# CPE dependency scanning

Find known vulnerabilities in CycloneDX SBOM components that are identified by a CPE, such as firmware and devices.

- Tier: Ultimate
- Offering: GitLab.com, GitLab Self-Managed, GitLab Dedicated
- Status: Experiment

- Introduced as an [experiment](../../../policy/development_stages_support.md#experiment) in GitLab 19.5.

GitLab matches software bill of materials (SBOM) components to advisories by their package URL (PURL).
Components identified only by a Common Platform Enumeration (CPE) name, such as firmware,
devices, and embedded software, get no vulnerability findings.

CPE dependency scanning matches these components by CPE.
It scans a CycloneDX SBOM, for example one provided by a supplier,
and reports the matches as dependency scanning vulnerabilities.
It runs as the [SBOM Scanner CI/CD component](https://gitlab.com/explore/catalog/security-products/experiments/sbom-scanner).

Share your feedback in [issue 644543](https://gitlab.com/gitlab-org/gitlab/-/issues/644543).

## Turn on CPE dependency scanning

Prerequisites:

- A job in the pipeline that generates the SBOM in CycloneDX JSON format and publishes it with
  [`artifacts:paths`](../../../ci/yaml/_index.md#artifactspaths).
- On GitLab Self-Managed and GitLab Dedicated, runners that can pull images from `registry.gitlab.com`, and
  [access to the GitLab.com component](../../../ci/components/_index.md#use-a-gitlabcom-component-on-gitlab-self-managed).

To turn on CPE dependency scanning:

1. In your `.gitlab-ci.yml` file, add the component and set the `sbom` input to the path of the SBOM.
   In this example, a `generate-sbom` job creates the SBOM.
   Replace `./generate-sbom.sh` with the command that generates your SBOM:

   ```yaml
   generate-sbom:
     stage: build
     script:
       - ./generate-sbom.sh > sbom.cdx.json
     artifacts:
       paths:
         - sbom.cdx.json

   include:
     - component: gitlab.com/security-products/experiments/sbom-scanner/sbom-scanner@~latest
       inputs:
         sbom: sbom.cdx.json
   ```

   The component adds a `sbom-scanner` job to the `test` stage.

1. Optional. If the SBOM is generated in the same stage as the `sbom-scanner` job,
   add [`needs`](../../../ci/yaml/_index.md#needs) so the job waits for the SBOM:

   ```yaml
   sbom-scanner:
     needs: [generate-sbom]
   ```

Do not also upload the SBOM with `artifacts:reports:cyclonedx`.
The component uploads a copy of the SBOM, and uploading both can list components twice.

The component has the following inputs:

| Input       | Default                | Description |
|-------------|------------------------|-------------|
| `sbom`      | None. Required.        | Path to the CycloneDX JSON SBOM, relative to the project directory. |
| `stage`     | `test`                 | Pipeline stage in which the job runs. |
| `job_rules` | `[{when: on_success}]` | Rules that control when the job runs. |

## Results

After a pipeline on the default branch succeeds:

- Each match appears in the [vulnerability report](../vulnerability_report/_index.md), with one
  finding for each CVE and component.
  Each finding shows the component's CPE, the version that was compared, and the affected versions
  of the advisory.
- The top-level components of the SBOM appear in the [dependency list](../dependency_list/_index.md),
  including components with no findings.
  Components of every type are listed as libraries, because the uploaded copy of the SBOM sets
  the type of each component to `library`.
  Nested components, and components with a PURL type that GitLab does not support, such as
  `pkg:generic`, are not listed.

The job fails, and uploads nothing, when the SBOM is missing or is not a CycloneDX JSON document.

The component's image is updated daily with new advisories, but findings are updated only when the
pipeline runs.
To scan for new advisories regularly, [schedule a pipeline](../../../ci/pipelines/schedules.md).

## Match criteria

Advisories come from the CVE Program and the National Vulnerability Database (NVD).

CPE dependency scanning matches components to advisories with the following rules:

- It matches components that have a CPE, unless they have a PURL of a type that
  [dependency scanning using SBOM](dependency_scanning_sbom/_index.md#supported-package-types) supports.
  For example, it matches a component that has a CPE and a `pkg:generic` or `pkg:deb` PURL.
- A component matches an advisory when its CPE has the same vendor and product,
  and its version is in the affected versions.
- The CPE part (application, operating system, or hardware) is not compared, because SBOMs often
  set the wrong part.
- Vendor and product names must match the advisory as written.
  A component with a wrong vendor has no findings.
- When the version in the CPE and the component's `version` differ, the component matches if
  either version is in the affected versions.
  The job log shows a warning.
