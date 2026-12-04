# Querying

:::{versionadded} 4.4
:::

The releng-tool application provides the ability to query for information about
a configured state. Query requests can be used to fetch for information such
as output directories for a project or a specific package.

A user can output all queryable information using:

```none
releng-tool query
```

Users can request to output [PEP 3101][pep-3101]-compatible formatted strings
for certain variables. For example, to query for the project's
[`OUTPUT_DIR`](env-output-dir) value, the following can be used:

```none
releng-tool query "{OUTPUT_DIR}"
```

The same applies for package-specific options. For example, to query a
package's [`<PKG_NAME>_BUILD_OUTPUT_DIR`](env-pkg-var-output-dir), either one
of the following can be used:

```none
releng-tool query "{LIBFOO_BUILD_OUTPUT_DIR}"
```

Or:

```none
releng-tool libfoo-query "{BUILD_OUTPUT_DIR}"
```

If a non-format string is provided, a sub-string matching is performed. For
example, if looking for any options with the string `version`, the following
can be used:

```none
releng-tool query version
```

Querying can also be performed for option values. Providing a string such as
`1.2.3` will return any options containing the version pattern inside:

```none
releng-tool query 1.2.3
```

When querying, the [`RELENG_INPUT_ACTION`](env-releng-input-action) and
[`RELENG_QUERY`](env-releng-query) environment variables will be set.


[pep-3101]: https://peps.python.org/pep-3101/
