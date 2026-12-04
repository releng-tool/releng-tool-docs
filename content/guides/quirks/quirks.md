# Quirks

releng-tool also provides a series of configuration quirks to change the
default running state of a run. This can be used to help manage rare host
environment scenarios where releng-tool may be experiencing issues.

## Command line quirks

Quirks for a run can be enabled through the command line. releng-tool accepts
`--quirk <quirk-id>` argument, for example:

```
releng-tool --quirk releng.some_quirk_id
```

If multiple quirks are desired, the quirk argument can be provided multiple
times:

```
releng-tool --quirk releng.quirk1 --quirk releng.quirk2
```

Configuration quirks do not persist and need to be utilized each run of
releng-tool.

## Configuration-driven quirks

Quirks can also be enabled through the [project configuration](conf-quirks).
For example, the following can be used to enable one or more quirks for a
releng-tool run:

```python
releng_config(
    ...
    quirks=[
        'releng.quirk1',
        'releng.quirk2',
        ...
    ],
)
```

## Available quirks

The following is a list of all available quirks supported by releng-tool:

:::{toctree}
:maxdepth: 1

releng.cmake.disable_default_prefix <quirk-cmake-disable_default_prefix>
releng.cmake.disable_direct_includes <quirk-cmake-disable_direct_includes>
releng.cmake.disable_export_compile_commands <quirk-cmake-disable_export_compile_commands>
releng.disable_devmode_ignore_cache <quirk-disable_devmode_ignore_cache>
releng.disable_prerequisites_check <quirk-disable_prerequisites_check>
releng.disable_remote_configs <quirk-disable_remote_configs>
releng.disable_remote_scripts <quirk-disable_remote_scripts>
releng.disable_verbose_patch <quirk-disable_verbose_patch>
releng.git.no_depth <quirk-git-no_depth>
releng.git.no_object_format <quirk-git-no_object_format>
releng.git.no_quick_fetch <quirk-git-no_quick_fetch>
releng.git.replicate_cache <quirk-git-replicate_cache>
releng.ignore_failed_extensions <quirk-ignore_failed_extensions>
releng.ignore_release_check <quirk-ignore_release_check>
releng.log.execute_args <quirk-log-execute_args>
releng.log.execute_env <quirk-log-execute_env>
releng.log.skip_package_versions_banner <quirk-log-skip_package_versions_banner>
releng.stats.no_pdf <quirk-stats-no_pdf>
releng.xmake.disable_arch_detection <quirk-xmake-disable-arch-detection>
releng.xmake.disable_deps_init <quirk-xmake-disable-deps-init>
:::
