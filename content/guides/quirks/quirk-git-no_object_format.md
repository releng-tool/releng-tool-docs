(quirk-releng.git.no_object_format)=
{class="quirk-header"}
# Quirk `releng.git.no_object_format`

releng-tool will query remote Git repositories for their configured
object-format configuration when helping to prepare a local Git cache
repository before fetching. This is performed using [`ls-remote`][git-ls-remote]
with the configured site and monitoring the protocol.

If users experience issues when attempting to query, the
`releng.git.no_object_format` quirk may be used. For example, using the command
line:

```
releng-tool --quirk releng.git.no_object_format
```

Or adding in the project configuration:

```python
releng_config(
    ...
    quirks=[
        ...
        'releng.git.no_object_format',
    ],
)
```

## See also

- [Git `ls-remote` option][][git-ls-remote]
- [Git init's `--object-format` option][git--object-format]
- [](quirks)


[git--object-format]: https://git-scm.com/docs/git-init#Documentation/git-init.txt---object-formatformat
[git-ls-remote]: https://git-scm.com/docs/git-ls-remote
