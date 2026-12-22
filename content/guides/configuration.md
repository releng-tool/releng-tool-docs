# Configuration

:::{versionadded} 4.0
Added support for `releng_config`. See
[modern versus classic configurations](conf-modern-v-classic).
:::

A releng-tool project defines its configuration options inside a
`releng-tool.rt` file at the root of a project (or other defaults; see
[alternative extensions](tips/alternative-extensions)). The primary
configuration option for a developer to define is `packages`, which is used
to hold a list of packages to be processed. For example, a project structure
such as follows:

```
└── my-project/
    ├── package/
    │   ├── package-a/
    │   │   └── ...
    │   ├── package-b/
    │   │   └── ...
    │   └── package-c/
    │       └── ...
    └── releng-tool.rt                <----
```

Can have a configuration (`releng-tool.rt`) such as:

```python
releng_config(
    packages=[
        'package-a',
        'package-b',
        'package-c',
    ],
)
```

Packages can be loaded implicitly. If other packages depend on each other,
a project may only list a subset of packages in a `packages` configuration.
For example, if the above had `package-b` dependent on both `package-a` and
`package-c`, then only `package-b` would need to be defined in the main
configuration file:

```python
releng_config(
    packages=[
        'package-b',
    ],
)
```

(conf-modern-v-classic)=
## Modern vs Classic

:::{versionadded} 4.0 Modern configuration approach was added.
:::

:::{note}
When using `releng_config` (modern approach), options configured in the
project's configuration global context (classic approach) will be ignored.
:::

Users can define their project configuration using either a modern approach
or classic approach. The modern approach for configurations is to use a
`releng_config` call:

```python
releng_config(
    # options
)
```

This call accepts arguments for all options noted in this document. For
example:

```python
releng_config(
    packages=[
        'package-a',
        'package-b',
        'package-c',
    ],
    environment={
        'MY_ENV': 'Example value',
    },
    url_mirror='ftp://mirror.example.org/cache/{name}/',
)
```

releng-tool also accepts a classical means to configure options by defining
options directly in the project configuration. The equivalent configuration
based on the above example would be:

```python
packages = [
    'package-a',
    'package-b',
    'package-c',
]

environment = {
    'MY_ENV': 'Example value',
}

url_mirror = 'ftp://mirror.example.org/cache/{name}/'
```

Either approach can be used. The use of `releng_config` is recommended solely
to help make it easier for users to have a clear section on
releng-tool-specific options being set over other implementation a user may
wish to add in the project configuration (e.g. custom argument handling,
additional sanity checks, etc.).

## Common options

A series of additional configuration options are available to be defined inside
the project's configuration. A list of common configuration options are as
follows:

(conf-default-internal)=
### `default_internal`

A flag to indicate that projects are implicitly loaded as internal projects.
By default, packages not explicitly configured as internal or external are
assumed to be external packages.

```python
releng_config(
    ...
    default_internal=True,    
)
```

See also [internal and external packages](intern-extern-pkgs).

(conf-environment)=
### `environment`

:::{versionadded} 1.3
:::

A dictionary to define environment variables to apply to all stages of
releng-tool.

```python
releng_config(
    ...
    environment={
        'MY_ENV_1': 'First example',
        'MY_ENV_2': 'Another example',
    }.
)
```

(conf-extensions)=
### `extensions`

A list of extensions to load before processing a releng-tool project. If an
extension cannot be loaded, releng-tool will stop with information on why
an extension could not be loaded.

```python
releng_config(
    ...
    extensions=[
        'ext-a',
        'ext-b',
    ],
)
```

See also [extensions](extensions/extensions).

(conf-external-packages)=
### `external_packages`

A list of external package locations. By default, packages for a project
will be searched for in root directory's package folder (`<root>/package`).
In some build environments, some packages may be required or may be preferred
to be located in another location/repository. To allow packages to be
loaded from another package container directory, one or more package
locations can be provided. For example:

```python
releng_config(
    ...
    external_packages=[
        releng_env('MY_EXTERNAL_PKG_DIR'),
    ],
)
```

(conf-license-header)=
### `license_header`

As the releng-tool build process is finalized, a license document can be
generated containing each package's license information. If a developer
wishes to add a custom header to the generated document, a header can be
defined by project's configuration. For example:

```python
releng_config(
    ...
    license_header='my leading content',
)
```

See also [licenses](licenses).

(conf-network-isolation)=
### `network_isolation`

:::{versionadded} 3.1
:::

A flag to indicate that non-fetch package stages will attempt to perform
[network isolation](/guides/network-isolation). This is to help promote/enforce
network-related interaction in expected stages which can be helpful for use
cases such as [offline builds](tips/offline-builds).

By default, network isolation is not enforced.

```python
releng_config(
    ...
    network_isolation=True,
)
```

See also [`LIBFOO_NETWORK_ISOLATION`](pkg-opt-network-isolation).

(conf-packages)=
### `packages`

A list of packages to process. Packages listed will be processed by
releng-tool till their completion. Package dependencies not explicitly
listed will be automatically loaded and processed as well.

```python
releng_config(
    ...
    packages=[
        'package-a',
        'package-b',
        'package-c',
    ],
)
```

The order of listed packages is used to determine the order of processed
packages (outside of ordered dictated by [`LIBFOO_NEEDS`](pkg-opt-needs)
configurations).

(conf-prerequisites)=
### `prerequisites`

:::{versionadded} 0.6
:::

A list of host tools to check for before running a releng-tool project.
Allows a developer to identify tools to check and fail-fast if missing,
instead of waiting for a stage which requires a specific tool and failing
later during a building, packaging, etc. phase.

```python
releng_config(
    ...
    prerequisites=[
        'tool-a',
        'tool-b',
        'tool-c',
    ],
)
```

(conf-revisions)=
### `revisions`

:::{versionadded} 2.8
:::

Provides a dictionary that defines which revisions to use for packages. While
package revisions are typically set using [`LIBFOO_VERSION`](pkg-opt-version)
or [`LIBFOO_REVISION`](pkg-opt-revision), using the project configuration's
`revisions` can provide a convenience factor when revisions want to be
maintained in a single location.

```python
releng_config(
    ...
    revisions={
        'libfoo': 'libfoo-v2.1',
        'myapp': '1.0.0',
    },
)
```

The dictionary will map a package name to a revision value. If an entry
exists for a package, its provided revision value will be used as if
[`LIBFOO_REVISION`](pkg-opt-revision) was configured with this same value.

Also consider:

- A package definition's revision value (i.e.
  [`LIBFOO_VERSION`](pkg-opt-version) or [`LIBFOO_REVISION`](pkg-opt-revision))
  takes precedence over revision values defined by this configuration option.
- If this option is used and a revision is not defined for a package, packages
  will use their standard way to resolving a revision.

(conf-sbom-format)=
### `sbom_format`

:::{versionadded} 0.15
:::
:::{versionchanged} 0.16 Support added for `json-spdx` and `rdp-spdx`.
:::
:::{versionchanged} 2.4 `rdp-spdx` renamed to `rdf-spdx`.
:::
:::{versionchanged} 2.10 Support added for `json-cyclonedx` and `xml-cyclonedx`.
:::

Configures the default format to use when generating a software bill of
materials (SBOM). By default, `text` format SBOMs are generated for a
project.

```python
releng_config(
    ...
    sbom_format='xml',
)
```

The following lists the available formats supported:

| Type | Value |
| -: | :- |
| CSV | `csv` |
| HTML | `html` |
| JSON | `json` |
| JSON (CycloneDX) | `json-cyclonedx` |
| JSON (SPDX) | `json-spdx` |
| RDF (SPDX) | `rdf-spdx` |
| Text | `text` (default) |
| XML | `xml` |
| XML (CycloneDX) | `xml-cyclonedx` |

Multiple formats can be provided. For example:

```python
releng_config(
    ...
    sbom_format=[
        'html',
        'json',
    ],
)
```

The `all` value is accepted to generate all supported SBOM variants.

See also [`sbom`](action-sbom) (action) and
[`--sbom-format <fmt>`](arg-sbom-format) (argument).

(conf-sysroot-prefix)=
### `sysroot_prefix`

:::{versionchanged} 2.8 Support added for path-like values.
:::

Define a custom sysroot prefix to provide to packages during their
configuration, build and installation stages. By default, the sysroot
prefix is typically set to `/usr`; for Windows, the value is empty.

```python
releng_config(
    ...
    sysroot_prefix='/usr',
)
```

See also [`LIBFOO_PREFIX`](pkg-opt-prefix) and [`PREFIX`](env-prefix).

(conf-url-mirror)=
### `url_mirror`

:::{versionchanged} 4.4 Support added for the `revision` format option.
:::

Specifies a mirror base site to be used for URL fetch requests. If this
option is set, any URL fetch requests will first be tried on the configured
mirror before attempting to acquire from the defined site in a package
definition.

```python
releng_config(
    ...
    url_mirror='ftp://mirror.example.org/data/',
)
```

The `url_mirror` configuration also accepts the following format options:

- `name`: the name of a package
- `revision`: the revision of a package
- `version`: the version of a package

For example:

```python
releng_config(
    ...
    url_mirror='ftp://mirror.example.org/cache/{name}/',
)
```

Where `{name}` will be replaced by the package name being fetched.

See also [`LIBFOO_NO_MIRROR`](pkg-opt-no-mirror).

## Advanced options

A list of more advanced configuration options are as follows:

(conf-cache-ext)=
### `cache_ext`

A transform for cache extension interpreting. This is an advanced
configuration and is not recommended for use except for special use cases
outlined below.

When releng-tool fetches assets from remote sites, the site value can used
to determine the resulting filename of a cached asset. For example,
downloading an asset from `https://example.org/my-file.tgz`, the locally
downloaded file will result in a `.tgz` extension. However, not all defined
sites will result in an easily interpreted cache extension. While
releng-tool will attempt its best to determine an appropriate extension
value to use, some use cases may not be able to be handled. To deal with
these cases, a developer can define a transform method to help translate
a site value into a known cache extension value.

Consider the following example: a host is used to acquire assets from a
content server. The URI to download an asset uses a unique request format
`https://static.example.org/fetch/25134`. releng-tool may not be able to
find the extension for the fetched asset, but if a developer knows the
expected archive types for these calls, a custom transform can be defined.
For example:

```python
def my_translator(site):
    if 'static.example.org' in site:
        return 'tgz'
    return None

releng_config(
    ...
    cache_ext=my_translator,
)
```

The above transform indicates that all packages using the
`static.example.org` site will be `tgz` archives.

(conf-default-cargo-target)=
### `default_cargo_target`

:::{versionadded} 4.4
:::

[Cargo](/guides/packages/pkg-type-cargo) packages can configure their
cross-compilation target on individual packages using
[`LIBFOO_CARGO_TARGET`](pkg-opt-cargo-target). However, if a developer
wishes to configure the default target across all Cargo packages, this
option may be used.

```python
releng_config(
    ...
    default_cargo_target='<tuple>',
)
```

See also [`LIBFOO_CARGO_TARGET`](pkg-opt-cargo-target).

(conf-default-cmake-build-type)=
### `default_cmake_build_type`

:::{versionadded} 2.7
:::

[CMake](/guides/packages/pkg-type-cmake) packages can configure their default
build type on individual packages using
[`LIBFOO_CMAKE_BUILD_TYPE`](pkg-opt-cmake-build-type). However, if a developer
wishes to configure the default build type across all CMake packages, this
option may be used. For example, to default to using the `Release` build type,
the following may be used:

```python
releng_config(
    ...
    default_cmake_build_type='Release',
)
```

See also [`LIBFOO_CMAKE_BUILD_TYPE`](pkg-opt-cmake-build-type).

(conf-default-devmode-ignore-cache)=
### `default_devmode_ignore_cache`

:::{versionadded} 2.1
:::

When operating in [development mode](/guides/development-mode), packages may
configure [`LIBFOO_DEVMODE_IGNORE_CACHE`](pkg-opt-devmode-ignore-cache) to
indicate that a package should ignore any generated cache when operating
from a clean state. If a developer is managing a package set in a project
where most (if not all) packages would want to use this feature, a global
override can be configured.

```python
releng_config(
    ...
    default_devmode_ignore_cache=True,
)
```

Setting this value to `True` will default all packages to operate with a
manner as if `LIBFOO_DEVMODE_IGNORE_CACHE = True`. Individual packages may
opt-out in this scenario by configuring `LIBFOO_DEVMODE_IGNORE_CACHE = False`.

See also [`LIBFOO_DEVMODE_IGNORE_CACHE`](pkg-opt-devmode-ignore-cache).

(conf-default-meson-build-type)=
### `default_meson_build_type`

:::{versionadded} 2.7
:::

[Meson](/guides/packages/pkg-type-meson) packages can configure their default
build type on individual packages using
[`LIBFOO_MESON_BUILD_TYPE`](pkg-opt-meson-build-type). However, if a developer
wishes to configure the default build type across all Meson packages, this
option may be used. For example, to default to using the `release` build type,
the following may be used:

```python
releng_config(
    ...
    default_meson_build_type='release',
)
```

See also [`LIBFOO_MESON_BUILD_TYPE`](pkg-opt-meson-build-type).

(conf-default-xmake-build-type)=
### `default_xmake_build_type`

:::{versionadded} 3.1
:::

[Xmake](/guides/packages/pkg-type-xmake) packages can configure a mode on
individual packages using
[`LIBFOO_XMAKE_BUILD_TYPE`](pkg-opt-xmake-build-type). However, if a developer
wishes to configure the default mode across all Xmake packages, this
option may be used. For example, to default to using the `debug` mode,
the following may be used:

```python
releng_config(
    ...
    default_xmake_build_type='debug',
)
```

See also [`LIBFOO_XMAKE_BUILD_TYPE`](pkg-opt-xmake-build-type).

(conf-extra-license-exceptions)=
### `extra_license_exceptions`

:::{versionadded} 0.14
:::

A dictionary to define extra license exceptions that are permitted in
package definitions. Packages which define license exceptions in a
[`LIBFOO_LICENSE`](pkg-opt-license) option are expected to use
[SPDX License Exceptions][spdx-exceptions]. If not, a warning is generated
by default. A project can define their own custom exceptions by adding them
into a project's `extra_license_exceptions` option to avoid this warning:

```python
releng_config(
    ...
    extra_license_exceptions={
        'My-Exception-ID': 'Exception Name',
    },
)
```

See also [licenses](licenses).

(conf-extra-licenses)=
### `extra_licenses`

:::{versionadded} 0.14
:::

A dictionary to define extra licenses that are permitted in package
definitions. Packages which define licenses in a
[`LIBFOO_LICENSE`](pkg-opt-license) option are expected to use a license
defined in the [SPDX License List][spdx-licenses]. If not, a warning is
generated by default. A project can define their own custom license by
adding them into a project's `extra_licenses` option to avoid this warning:

```python
releng_config(
    ...
    extra_licenses={
        'My-License-ID': 'License Name',
    },
)
```

See also [licenses](licenses).

(conf-lint-max-version)=
### `lint_max_version`

:::{versionadded} 3.0
:::

:::{tip}
Using the environment option
[`RELENG_LINT_MAX_VERSION`](env-releng-lint-max-version) in CI or a calling
script may result in a better developer experience.
:::

Configures the maximum lint version checks when using the [`lint`](action-lint)
action.

```python
releng_config(
    ...
    lint_max_version='3.0',
)
```

The version provided maps to the version of a target releng-tool release.

See also [Linting](linting) and
[`RELENG_LINT_MAX_VERSION`](env-releng-lint-max-version).

(conf-override-extract-tools)=
### `override_extract_tools`

A dictionary to be provided to map an extension type to an external tool
to indicate which tool should be used for extraction. For example, when a
`.zip` archive is being processed for extraction, releng-tool will
internally extract the archive. However, a user may wish to override this
tool with their own extraction utility. Consider the following example:

```python
releng_config(
    ...
    override_extract_tools={
        'zip': '/opt/my-custom-unzip {file} {dir}',
    },
)
```

The `{file}` key will be replaced with the file to be extracted, and the
`{dir}` key will be replaced where the contents should extract to.

(conf-quirks)=
### `quirks`

A list of configuration quirks to apply to deal with corner cases which
can prevent releng-tool operating on a host system.

```python
releng_config(
    ...
    quirks=[
        'releng.<special-quirk-id>',
    ],
)
```

For a list of available quirks, see [quirks](quirks/quirks).

(conf-urlopen-context)=
### `urlopen_context`

:::{versionadded} 0.10
:::

Allows a project to specify a custom SSL context [^urlopen] to apply for
URL fetch requests. This can be useful for environments which may
experience `CERTIFICATE_VERIFY_FAILED` errors when attempting to fetch
files. A custom SSL context can be created and tailored for a build
environment. For example:

```python
import ssl
...

releng_config(
    ...
    urlopen_context=ssl.create_default_context(),
)
```

[^urlopen]: <https://docs.python.org/library/urllib.request.html#urllib.request.urlopen>

(conf-vsdevcmd)=
### `vsdevcmd`

:::{note}
The option is ignored in non-Windows environments.
:::

:::{versionadded} 1.4
:::
:::{versionchanged} 2.5
Cycles through all applicable configured products until the first install
that provides `VsDevCmd.bat` is found.
:::

Allows a project to automatically load Visual Studio Developer Command
Prompt (`VsDevCmd.bat`) variables into the releng-tool process. This will
allow packages and post-build scripts to invoke commands as if releng-tool
was started from within a Visual Studio Developer Command Prompt.

```python
releng_config(
    ...
    vsdevcmd=True,
)
```

The version of which Visual Studio application it used is determined with
the help of [Visual Studio Locator][vswhere] (vswhere). By default, the
newest version of Visual Studio and the most recent installed version is
used (assuming the installation includes a `VsDevCmd.bat` script).

Projects looking to use an explicit version of Visual Studio can specify a
version string that is compatible with Visual Studio Locator's `-version`
argument.

```python
releng_config(
    ...
    vsdevcmd='[17.0,18.0)',
)
```

See also [`vsdevcmd_products`](conf-vsdevcmd-products) and
[`LIBFOO_VSDEVCMD`](pkg-opt-vsdevcmd).

(conf-vsdevcmd-products)=
### `vsdevcmd_products`

:::{note}
The option is ignored in non-Windows environments.
:::

:::{versionadded} 2.4
:::

Allows a project to configure which products to search for when releng-tool
invokes [Visual Studio Locator][vswhere] to find which Visual Studio tooling
to use. By default, releng-tool operates as if `vswhere` is invoked with the
`-products *` argument. Providing a string in this option replaces the
asterisk value with the configured value.

```python
releng_config(
    ...
    vsdevcmd_products='Microsoft.VisualStudio.Product.BuildTools',
)
```

See also [`vsdevcmd`](conf-vsdevcmd) and
[`LIBFOO_VSDEVCMD_PRODUCTS`](pkg-opt-vsdevcmd-products).


[spdx-exceptions]: https://spdx.org/licenses/exceptions-index.html
[spdx-licenses]: https://spdx.org/licenses/
[vswhere]: https://github.com/microsoft/vswhere
