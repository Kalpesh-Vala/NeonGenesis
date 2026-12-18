# Neon Genesis version history

The annotated tag **v1.0.0** captures the playable game before additional features. Its three import commits group existing game files, tests and documentation. The import records the state of the files at the time Git tracking started. Earlier development history was unavailable.

| Location | Branch or tag | Purpose |
| --- | --- | --- |
| Project root | `main` | Stable game. Open `NeonGenesis.html` here to play the baseline. |
| `development/` | `feature/rise-of-the-factions` | Separate working files for new features and testing. |
| `v1.0.0` | Annotated tag | Original snapshot, including the horizontal shortcut fix. |
| `NeonGenesis-v1.0.0.bundle` | Portable Git backup | Contains the baseline, both branches and versioning notes as of setup. |

## Work on a feature

The original workspace reserves its standard `.git` directory as read-only. This checkout uses `.neon-git/` for shared Git metadata. From the project root, run `git --git-dir=.neon-git status` for the stable copy and `git -C development status` for the development copy. Ordinary Git commands work inside `development/` and in independent clones.

Start a feature from a clean development checkout. Replace `feature/new-district` with a descriptive name.

```sh
cd development
git switch develop
git switch -c feature/new-district
```

Make edits in that folder. Rebuild with `npm run build` after editing the JavaScript modules. For CSS or asset changes alone, use `npm run pack`. Run `npm test`, review the diff, and commit the intended source, tests and updated game builds together. Merge the tested feature into `develop`. Promote it to `main` only when ready for release.

Use a different port for development, such as `node server.js 3001` alongside a stable game served on port 3000. 2.0 writes separate character slots. It reads the 1.0 key only to make a copy. Git does not back up browser saves or the online SQLite file.

## Recover the original game

Keep a copy of the bundle outside this folder for protection against disk or directory loss. From the folder containing the bundle, restore the release in a **new** directory without overwriting either working copy.

```sh
git clone -b main NeonGenesis-v1.0.0.bundle NeonGenesis-restored
git -C NeonGenesis-restored switch -c recovery/original v1.0.0
```

Open `NeonGenesis-restored/NeonGenesis.html`. No build is required. A clone has a standard `.git` directory and does not need the original workspace metadata.

## Publish a new public GitHub repository

Use a network-connected terminal with GitHub CLI. Run `gh auth login` if needed and check the active account with `gh auth status`. From the original project root, run these commands for a **new** repository. If creation fails, stop and check the account and repository name.

```sh
cd development
gh repo create NeonGenesis --public --source=. --remote=origin &&
git push -u origin main &&
git push -u origin develop &&
git push origin v1.0.0
```

If you already have a repository, verify its owner, visibility and contents before using it. Avoid force-pushing over existing history. Hosting the repository publicly makes its committed files and history readable by anyone.
