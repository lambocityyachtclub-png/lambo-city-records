# ALIVE — LAMBO CITY Approved Collection

The Approved Collection is the permanent, owner-governed history of LAMBO CITY releases that the owner explicitly approved and that successfully reached Production.

## How a milestone qualifies

A production deployment is not automatically an approved milestone. The owner must deliberately run **ALIVE Approved Collection Capture** in GitHub Actions and provide the exact production deployment ID, deployed commit SHA, production URL, and a short approval summary. The workflow verifies that the actor is the configured repository owner, the deployment is Production, the deployment points to that exact commit, and a successful deployment status exists.

Each successful capture creates a uniquely named annotated Git tag and GitHub Release with a machine-readable manifest attached. Existing tags are never overwritten. Browse the collection in the repository's GitHub Releases page and open the attached `approved-release-manifest.json` to inspect its provenance.

## Storage efficiency

The archive stores immutable Git commit/tree references and compact manifests. Git content-addresses file blobs, so unchanged file contents are shared between releases instead of duplicated in full. The release manifest records the tree SHA and tracked-file inventory.

External assets are not silently assumed to be backed up. Media, remote models, storage objects, databases, runtime data, and deployment configuration references require separate inventories and checksums. Never archive secret values, tokens, private keys, or `.env` files. Git LFS pointers cause capture to stop until their external objects have an explicit archival plan.

## Recovery status

New records are deliberately marked `captured-source-only`. They are not full recovery copies until all required external dependencies have been inventoried and an isolated restore test succeeds. The capture workflow does not perform a production rollback or deployment.

## Safety

- Only the configured repository owner can run the capture workflow.
- The deployment ID must resolve to the supplied exact commit and Production environment.
- A successful production status is required.
- A duplicate tag is rejected; prior history is never rewritten.
- Production rollback always requires separate explicit owner approval.
- Configure a GitHub tag ruleset for `alive-approved-*` to block updates and deletion before claiming server-enforced immutability.
- This workflow creates source records only. It does not change the live site.
