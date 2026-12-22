# Site definitions

The following outlines the details for defining supported site definitions.
If attempting to use an extension-provided site type, please refer to the
documentation provided by the extension.

```{note}
All site values can be defined with a unique prefix value (e.g. `git+` for
Git sources); however, this is optional if a package wishes to use the
[`LIBFOO_VCS_TYPE`](pkg-opt-vcs-type) option.
```

(site-breezy)=
## Breezy site

:::{versionadded} 1.4
:::

To define a [Breezy][breezy]-based location, the site value must be
prefixed with a `brz+` value. A site can be defined as follows:

```python
LIBFOO_SITE = 'brz+https://example.com/project/trunk'
```

Or:

```python
LIBFOO_SITE = 'brz+lp:<project>'
```

The value after the prefix is a path which will be provided to a `brz export`
call [^brzexport]. Content from a Bazaar or Git repository will be fetched and
archived into a file during the fetch stage. Once a cached archive is made, the
fetch stage will be skipped unless the archive is manually removed.

````{tab} Tagged Clone

The following shows an example of cloning a v1.0 tag:

```python
LIBFOO_REVISION = 'tag:v${LIBFOO_VERSION}'
LIBFOO_SITE = 'brz+https://example.com/project/trunk'
LIBFOO_VERSION = '1.0'
```
````

````{tab} Branch Clone

The following shows an example of cloning the latest trunk branch:

```python
LIBFOO_REVISION = '-1'
LIBFOO_SITE = 'brz+https://example.com/project/trunk'
```
````

(site-cvs)=
## CVS site

To define a [CVS][cvs]-based location, the site value must be prefixed
with a `cvs+` or other common CVSROOT value. A site can be defined as
follows:

```python
LIBFOO_SITE = ':pserver:anonymous@cvs.example.com:/var/lib/cvsroot mymodule'
# (or)
LIBFOO_SITE = 'cvs+:ext:cvs@cvs.example.org:/usr/local/cvsroot mymodule'
```

The value after the prefix is a space-separated pair, where the first part
represents the CVSROOT [^cvsroot] to use and the second part specifies the
CVS module [^cvsmodule]  to use. Content from a CVS repository will be
fetched and archived into a file during the fetch stage. Once a cached archive
is made, the fetch stage will be skipped unless the archive is manually
removed.

````{tab} Tagged Clone

The following shows an example of cloning a libfoo-1.2.3 tag:

```python
LIBFOO_REVISION = 'libfoo-${LIBFOO_VERSION}'
LIBFOO_SITE = ':pserver:anonymous@cvs.example.com:/var/lib/cvsroot libfoo'
LIBFOO_VERSION = '1.2.3'
```
````

````{tab} Branch Clone

The following shows an example of cloning a v1.x LTS branch:

```python
LIBFOO_REVISION = 'lts-1.x'
LIBFOO_SITE = ':pserver:anonymous@cvs.example.com:/var/lib/cvsroot libfoo'
```
````

(site-file)=
## File site

:::{versionadded} 2.0
:::

Site type dedicated for accepting a file uniform resource identifier
(`file://`). The site value also accepts the `file+` prefix.

```python
LIBFOO_SITE = 'file:///mnt/share/libfoo.tgz'
```

Or:

```python
LIBFOO_SITE = 'file+/mnt/share/libfoo.tgz'
```

(site-git)=
## Git site

To define a [Git][git]-based location, the site value must be prefixed with
a `git+` value or postfixed with the `.git` value. A site can be defined
as follows:

```python
LIBFOO_SITE = 'https://example.com/libfoo.git'
```

Or:

```python
LIBFOO_SITE = 'git+git@example.com:base/libfoo.git'
```

The site value (less prefix, if used) is used as a Git remote [^gitremote]
for a locally managed cache source. Git sources will be cached inside the
`cache` directory on first-run. Future runs to fetch a project's source
will use the cached Git file system. If a desired revision exists, content
will be acquired from the cache location. If a desired revision does not
exist, the origin remote will be fetched for the new revision (if it exists).

````{tab} Tagged Clone

The following shows an example of cloning a v1.2.3 tag:

```python
LIBFOO_REVISION = 'v${LIBFOO_VERSION}'
LIBFOO_SITE = 'git+git@example.com:base/libfoo.git'
LIBFOO_VERSION = '1.2.3'
```
````

````{tab} Branch Clone

The following shows an example of cloning a v1.x LTS branch:

```python
LIBFOO_REVISION = 'lts-1.x'
LIBFOO_SITE = 'https://example.com/libfoo.git'
```
````

````{tab} Commit Hash Clone

The following shows an example of cloning with a commit hash:

```python
LIBFOO_REVISION = 'da39a3ee5e6b4b0d3255bfef95601890afd80709'
LIBFOO_SITE = 'git+ssh://git.example.com/group/libfoo.git'
```
````

(site-local)=
## Local site

To define a package to use local site/sources, the site value can be set
to `local`. A local site can be defined as follows:

```python
LIBFOO_SITE = 'local'
```

This is equivalent to configuring [`LIBFOO_VCS_TYPE`](pkg-opt-vcs-type)
to a `local` VCS type as well. Note that a local package is intended for
development/testing/training purposes. See
[`LIBFOO_VCS_TYPE`](pkg-opt-vcs-type) for more information.

(site-lore)=
## Lore site

:::{versionadded} 3.1
:::

To define a [Lore][lore]-based location, the site value must be prefixed with
a `lore+` or `lore://` value. A site can be defined as follows:

```python
LIBFOO_SITE = 'lore://lore.example.org:30000'
```

Or:

```python
LIBFOO_SITE = 'lore+urc://sources.example.org'
```

The site value (less prefix, if used) is used as the URL in a Lore clone
[^loreclone] request. Content from a Lore repository will be fetched and
archived into a file during the fetch stage. Once a cached archive is made, the
fetch stage will be skipped unless the archive is manually removed.

````{tab} Branch Clone

The following shows an example of cloning a v1.x LTS branch:

```python
LIBFOO_REVISION = 'lts-1.x'
LIBFOO_SITE = 'lore://lore.example.org'
```
````

````{tab} Revision Hash Clone

The following shows an example of cloning with a revision hash:

```python
LIBFOO_REVISION = 'a89c9b0632406842567001d0b77d8cfdef3c3fc810457498bcb500b7e3172197'
LIBFOO_SITE = 'lore+lores://sources.example.org'
```
````

(site-mercurial)=
## Mercurial site

To define a [Mercurial][mercurial]-based location, the site value must be
prefixed with a `hg+` value. A site can be defined as follows:

```python
LIBFOO_SITE = 'hg+https://example.com/project'
```

The value after the prefix is used as the `SOURCE` in an `hg clone` call
[^hgclone]. Mercurial sources will be cached inside the `cache` directory on
first-run. Future runs to fetch a project's source will use the cached Mercurial
repository. If a desired revision exists, content will be acquired from the
cache location. If a desired revision does not exist, the origin remote will be
pulled for the new revision (if it exists).

````{tab} Tagged Clone

The following shows an example of cloning a v1.2.3 tag:

```python
LIBFOO_REVISION = 'v${LIBFOO_VERSION}'
LIBFOO_SITE = 'hg+https://hg.example.org/repo/hello'
LIBFOO_VERSION = '1.2.3'
```
````

````{tab} Branch Clone

The following shows an example of cloning a v1.x LTS branch:

```python
LIBFOO_REVISION = 'lts-1.x'
LIBFOO_SITE = 'hg+https://hg.example.org/repo/hello'
```
````

(site-perforce)=
## Perforce site

:::{versionadded} 0.17
:::

To define a Perforce-based location, the site value must be prefixed with
a `perforce+` value. A site can be defined as follows:

```python
LIBFOO_SITE = 'perforce+srcs.example.com:1666 //base/libfoo/main'
```

Or:

```python
LIBFOO_SITE = 'perforce+guest@tcp4:perforce.example.org:1666 //guest/libfoo'
```

The value after the prefix is a space-separated pair, where the first part
represents the Perforce service (`P4PORT` [^p4port]) to use and the second
part specifies the Perforce depot path. Perforce data is fetched using
`git p4 <option>` [^git-p4] command. This requires a host to have both
[Git][git] and Perforce's [Helix Command-Line Client (P4)][perforce-cli]
installed. Content from a Perforce depot will be fetched and archived into
a file during the fetch stage. Once a cached archive is made, the fetch stage
will be skipped unless the archive is manually removed.

````{tab} Revision Clone

The following shows an example of cloning the 27574 revision:

```python
LIBFOO_SITE = 'perforce+srcs.example.com:1666 //base/libfoo/main'
LIBFOO_VERSION = '27574'
```
````

(site-rsync)=
## rsync site

:::{versionadded} 0.10
:::

To define an rsync-based location, the site value must be prefixed with an
`rsync+` value. A site can be defined as follows:

```python
LIBFOO_SITE = 'rsync+<source>'
```

The value of `<source>` will be provided to a `rsync` call's [^rsynccommand]
`SRC` value. Fetched content will be stored in an archive inside the `dl`
directory. Once fetched, the fetch stage will be skipped unless the archive
is manually removed. By default, the `--recursive` argument is applied.
Adding or replacing options can be done by using the
[`LIBFOO_FETCH_OPTS`](pkg-opt-fetch-opts) option.

(site-scp)=
## SCP site

To define an SCP-based location, the site value must be prefixed with a `scp+`
value. A site can be defined as follows:

```python
LIBFOO_SITE = 'scp+[user@]host:]file'
```

The value after the prefix is a path which will be provided to a `scp` call's
[^scpcommand] source host value. The SCP site only supports copying a file from
a remote host. The fetched file will be stored inside the `dl` directory. Once
fetched, the fetch stage will be skipped unless the file is manually removed.

(site-svn)=
## SVN site

To define a [Subversion][subversion]-based location, the site value must be
prefixed with a `svn+` value. A site can be defined as follows:

```python
LIBFOO_SITE = 'svn+https://svn.example.com/repos/libfoo/c/branches/libfoo-1.2'
```

The value after the prefix is a path which will be provided to a
`svn checkout` call [^svncheckout]. Content from a Subversion repository will
be fetched and archived into a file during the fetch stage. Once a cached
archive is made, the fetch stage will be skipped unless the archive is
manually removed.

````{tab} Explicit Tagged Clone

The following shows an example of cloning a v1.2.3 tag with a fixed SVN
revision value:

```python
LIBFOO_REVISION = 46801
LIBFOO_SITE = 'svn+https://svn.example.com/repos/libfoo/c/tags/${LIBFOO_VERSION}'
LIBFOO_VERSION = '1.2.3'
```

This ensures a fixed/repeatable clone experience.
````

````{tab} Flexible Tagged Clone

The following shows an example of cloning a v1.2.3 tag with a flexible
revision value:

```python
LIBFOO_REVISION = 'HEAD'
LIBFOO_SITE = 'svn+https://svn.example.com/repos/libfoo/c/tags/${LIBFOO_VERSION}'
LIBFOO_VERSION = '1.2.3'
```

Provides a simple definition to clone a tag without needing to determine an
explicit SVN revision. This approach supports moved tags.
````

````{tab} Branch Clone

The following shows an example of cloning a v1.x LTS branch:

```python
LIBFOO_REVISION = 'HEAD'
LIBFOO_SITE = 'svn+https://svn.example.com/repos/libfoo/c/branches/1.x-lts'
```
````

(site-url)=
## URL site (default)

All packages that do not define a helper prefix/postfix value (as seen
in other site definitions) or do not explicitly set a
[`LIBFOO_VCS_TYPE`](pkg-opt-vcs-type) value (other than `url`), will be
considered a URL site. A URL site can be defined as follows:

```python
LIBFOO_SITE = 'https://example.com/my-file'
```

The site value provided will be directly used in a URL request. URL values
supported are defined by the Python's `urlopen` implementation [^urlopen],
which includes (but not limited to) `http(s)://`, `ftp://` and more.

See also [`urlopen_context`](conf-urlopen-context).


[^brzexport]: <https://www.breezy-vcs.org/doc/en/user-reference/export-help.html>
[^cvsmodule]: <https://www.gnu.org/software/trans-coord/manual/cvs/html_node/checkout.html#checkout>
[^cvsroot]: <https://www.gnu.org/software/trans-coord/manual/cvs/html_node/Specifying-a-repository.html>
[^git-p4]: <https://git-scm.com/docs/git-p4>
[^gitremote]: <https://git-scm.com/docs/git-remote>
[^hgclone]: <https://www.mercurial-scm.org/help/commands/clone>
[^loreclone]: <https://epicgames.github.io/lore/reference/lore-cli-commands/?h=clone#lore-repository-clone>
[^p4port]: <https://www.perforce.com/manuals/cmdref/Content/CmdRef/P4PORT.html>
[^rsynccommand]: <https://linux.die.net/man/1/rsync>
[^scpcommand]: <https://linux.die.net/man/1/scp>
[^svncheckout]: <http://svnbook.red-bean.com/en/1.7/svn.ref.svn.c.checkout.html>
[^urlopen]: <https://docs.python.org/library/urllib.request.html#urllib.request.urlopen>

[breezy]: https://www.breezy-vcs.org/
[cvs]: http://cvs.nongnu.org/
[git]: https://git-scm.com/
[lore]: https://lore.org/
[mercurial]: https://www.mercurial-scm.org/
[perforce-cli]: https://www.perforce.com/manuals/p4guide/Content/P4Guide/chapter.install.html
[subversion]: https://subversion.apache.org/
