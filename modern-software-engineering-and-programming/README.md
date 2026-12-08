# Modern Software Engineering and Programming

For programmers who can build an application on their own, this course studies how a team can keep changing that application without losing confidence in its behavior. You will turn a feature request into tested code, review a change, and carry a versioned release through an automated build and a rehearsed rollback.

20 lectures × 4 videos · 12–15 min each, one idea per video · about 20 hours · English · Track: Software engineering · Course code: SWE

Taught by [Dr. Mohammed Alnemari](https://www.youtube.com/@DrNemari).

## Prerequisites

Experience writing and debugging a multi-file program in a language such as Python. The course introduces the Git, testing, and release workflows used in the assignments.

## Learning outcomes

- Turn an ambiguous request into examples and acceptance criteria.
- Separate domain rules from storage and transport behind testable interfaces.
- Refactor existing code while preserving externally visible behavior.
- Review human- and AI-authored changes against contracts and regression tests.
- Build, release, and roll back a versioned artifact using repeatable commands.

## Lecture plan

Each lecture is about one hour, split into four videos of 12–15 minutes, one idea per video. Video codes read SWE-LL.V (lecture, video).

### L01 · Understanding a change request

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-01.1 | Identify the stakeholder’s goal | Asking why users want an archive command reveals their goal of finding active records while keeping older records available. |
| SWE-01.2 | Write an acceptance example | An acceptance example names the starting records, the command the user runs, and the output they expect. |
| SWE-01.3 | Draw the scope boundary | Explicitly excluding permanent deletion keeps the archive request from changing how long records are retained. |
| SWE-01.4 | Decide what an empty list means | When every stored record is archived, the agreed behavior is for the default list command to succeed and print no records. |

### L02 · Working in Git

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-02.1 | Read a commit graph | Following parent links from two branch tips reveals which commits belong to their shared history. |
| SWE-02.2 | Commit one behavior change | A commit that changes one behavior and includes its tests gives reviewers one decision to make. |
| SWE-02.3 | Trace a three-way merge | A three-way merge combines two branch tips by comparing each with a common base. |
| SWE-02.4 | Resolve a filter conflict | When two branches edit the same filter, the acceptance example tells the developer which records the merged filter must return. |

### L03 · Code that communicates intent

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-03.1 | Name the predicate | A predicate named `is_archived` lets a reader understand a filter without knowing how the archive state is stored. |
| SWE-03.2 | State the function contract | A contract promising that `find_record` returns `None` for an unknown identifier tells callers how to check for absence. |
| SWE-03.3 | Distinguish failure modes | A missing record and a failed database read need distinct error signals because callers recover from them differently. |
| SWE-03.4 | Signal failure to a shell script | A nonzero exit status lets a shell script detect an archive failure even when nobody reads the error message. |

### L04 · Modules and boundaries

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-04.1 | Group rules that change together | Archive and restore rules belong in the same module when both change for the same business reason. |
| SWE-04.2 | Trace coupling through a column rename | A listing function that refers directly to database column names must change when those columns are renamed. |
| SWE-04.3 | Point dependencies toward the domain | The domain defines the storage operations it needs, and each storage implementation supplies them. |
| SWE-04.4 | Swap storage behind one interface | Running the same archive command against memory and database adapters tests whether its domain rules depend on a particular adapter. |

### L05 · Modeling a domain

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-05.1 | Preserve identity across state changes | An archived record must retain its identifier so existing references still point to that record. |
| SWE-05.2 | Compare identifiers by value | Two `RecordId` instances holding the same identifier compare equal regardless of where they were constructed. |
| SWE-05.3 | Specify allowed state transitions | A transition rule states which command can move a record from its current state to another allowed state. |
| SWE-05.4 | Archive a record twice | If archiving means setting the state to archived, a second archive command leaves the record in the same state. |

### L06 · Testing behavior

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-06.1 | Choose a test oracle | An acceptance example supplies expected output independently of the listing function under test. |
| SWE-06.2 | Test the empty-list boundary | Zero and one matching record exercise opposite sides of the boundary between an empty result and a nonempty result. |
| SWE-06.3 | Structure a test around one action | An arrange–act–assert test makes the command responsible for the observed behavior easy to distinguish from the setup. |
| SWE-06.4 | Assert which record survived the filter | Checking the returned identifier catches a reversed archive filter even when the result count is correct. |

### L07 · Testing across interfaces

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-07.1 | Force a read failure with a stub | A stub supplies a chosen response so a test can exercise the caller’s error path on demand. |
| SWE-07.2 | Keep state in a fake | An in-memory storage fake retains writes so a test can observe an archive operation through a later read. |
| SWE-07.3 | Run one contract against both stores | Running the same contract tests against both storage implementations checks whether clients can rely on the same observable behavior. |
| SWE-07.4 | Reopen a database in a fixture | A temporary database fixture lets a test check that a committed archive operation remains visible after reopening the database. |

### L08 · Property-based testing

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-08.1 | Generate mixed record lists | A Hypothesis generator can produce lists of active and archived records in varying orders. |
| SWE-08.2 | State a property of every listing | Every identifier in the default listing must belong to an active record in the generated input. |
| SWE-08.3 | Shrink a failing input | Hypothesis shrinks a failure by trying simpler inputs that still violate the property. |
| SWE-08.4 | When an empty result passes | A broken filter that always returns an empty list satisfies the claim that every returned record is active. |

### L09 · Working with existing code

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-09.1 | Characterize the current command | A characterization test captures the Python command’s observed output before the storage code changes. |
| SWE-09.2 | Find a seam for storage | Passing a storage object into a command creates a seam where a pytest test can substitute another implementation. |
| SWE-09.3 | Refactor one operation at a time | Moving one read operation at a time lets the team check each change against its characterization tests. |
| SWE-09.4 | Compare readers on existing data | Running both readers against the same saved records exposes differences in how the command displays preexisting data. |

### L10 · Designing an API

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-10.1 | Define what an omitted field means | Defining a default for a new request field lets the server interpret requests written for the older schema. |
| SWE-10.2 | Make a compatibility promise | Promising ascending identifier order lets clients rely on that ordering even after the service changes its storage implementation. |
| SWE-10.3 | Give clients a deprecation window | A deprecation window gives clients time to move to a supported replacement before a field is removed. |
| SWE-10.4 | Try a new field on old clients | An older client that rejects unknown fields can break when a response gains even an optional field. |

### L11 · Architecture decisions

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-11.1 | Make responsiveness measurable | A listing time limit at a stated record count turns responsiveness into a constraint the team can test. |
| SWE-11.2 | Compare designs under one workload | Timing a file scan and an indexed lookup on the same records and queries makes their read costs comparable. |
| SWE-11.3 | Record why a design was chosen | An architecture decision record preserves the assumptions and tradeoffs that explain why the team chose a storage design. |
| SWE-11.4 | Measure the write cost of indexing | Timing identical inserts with and without the listing index quantifies its effect on write latency. |

### L12 · Persistent state

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-12.1 | Expand the schema before migrating data | A migration can add a nullable archive timestamp while existing rows still express archive state through the old flag. |
| SWE-12.2 | Let old readers tolerate new columns | A reader that selects columns by name can tolerate an added column when the selected columns keep their meanings. |
| SWE-12.3 | Count records awaiting backfill | Counting archived records still missing timestamps measures how many records the backfill has left to convert. |
| SWE-12.4 | Verify the dates that were written | Comparing backfilled dates with archive history catches wrong values that a count of populated dates would miss. |

### L13 · Concurrent operations

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-13.1 | Give retries a shared identity | Reusing one idempotency key for every attempt at a logical create request lets the service recognize retries. |
| SWE-13.2 | Commit the key with the record | Enforcing key uniqueness in the transaction that inserts the record prevents concurrent retries from creating duplicate records. |
| SWE-13.3 | Bound retries for transient failures | A retry limit caps the number of attempts one request can trigger during a persistent outage. |
| SWE-13.4 | Replay a create after a timeout | When a commit succeeds but its reply is lost, retrying with the same key should return the original record identifier. |

### L14 · Code review

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-14.1 | Size the diff for one decision | Separating a storage rename from a behavior change lets reviewers evaluate the new archive rule on its own. |
| SWE-14.2 | Ask for behavioral evidence | A test that fails on the old filter and passes on the patch demonstrates the specific behavior the patch changes. |
| SWE-14.3 | Resolve disagreement against acceptance criteria | An agreed acceptance criterion gives reviewers a basis for settling conflicting interpretations of the requested behavior. |
| SWE-14.4 | Test a disputed performance claim | Timing both versions on the same record set can settle whether a proposed filter speeds up that workload. |

### L15 · AI-assisted programming

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-15.1 | Bound the requested patch | Naming the allowed files and required archive behavior limits the scope of a patch requested from a model running through llama.cpp. |
| SWE-15.2 | Check generated imports | Checking each generated import against the pinned environment exposes dependencies the patch assumes are installed. |
| SWE-15.3 | Derive tests from acceptance examples | Deriving expected output from acceptance examples keeps a generated patch from defining its own standard of correctness. |
| SWE-15.4 | Challenge an ordering assumption | A fake store returning records in reverse identifier order exposes a patch that assumes storage iteration supplies the promised ascending order. |

### L16 · Continuous integration

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-16.1 | Recreate the test environment | Pinning the interpreter and dependencies gives a clean CI runner the same software versions used for local tests. |
| SWE-16.2 | Catch a type error before execution | A static type checker can flag a path that returns `None` where the caller expects a record. |
| SWE-16.3 | Give each test its own database | A fresh database for each test prevents one test’s committed records from becoming another test’s starting state. |
| SWE-16.4 | Expose a test order dependency | A listing test that passes only after a creation test reveals a dependency on state left by the earlier test. |

### L17 · Packaging and releases

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-17.1 | Lock transitive dependencies | A dependency lock records the selected transitive versions so a later build can install the same package set. |
| SWE-17.2 | Identify an artifact by digest | A cryptographic digest identifies the exact bytes of the packaged command-line application. |
| SWE-17.3 | Tag the release revision | A release tag names the source revision from which the team intends to build a version. |
| SWE-17.4 | Compare artifacts from two clean builds | Different artifact digests from clean builds of the same tag reveal a difference that matching version labels cannot detect. |

### L18 · Continuous delivery

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-18.1 | Limit exposure with a staged rollout | Releasing to a small group first limits how many users encounter a defect before the team evaluates the rollout. |
| SWE-18.2 | Check readiness with a known read | Checking that the candidate can read a known record tests storage readiness before it receives normal traffic. |
| SWE-18.3 | Rehearse the rollback | A rollback rehearsal runs the previous artifact against the database state left by the candidate release. |
| SWE-18.4 | Read a staged write after rollback | Reopening a record written during a Podman rollout tests whether the previous release still interprets its archive state correctly. |

### L19 · Operating a service

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-19.1 | Trace a request through structured logs | A shared request identifier in structured log entries lets an operator follow one command across service boundaries. |
| SWE-19.2 | Measure listing availability | The fraction of valid listing requests completed successfully over a stated window measures availability for that operation. |
| SWE-19.3 | Reconstruct the incident timeline | Correlating release events with request outcomes places the first observed failure relative to the rollout. |
| SWE-19.4 | Count the requests behind the errors | Grouping timeout entries by request identifier distinguishes one request logged three times from three requests that each failed once. |

### L20 · Maintaining a release

| Video | Title | The one idea |
| --- | --- | --- |
| SWE-20.1 | Triage defects by user impact | The risk of losing stored records can justify an immediate fix even when few users have reported the defect. |
| SWE-20.2 | Reproduce a released regression | A saved record from the affected version can become a minimal pytest fixture that reproduces an archive regression. |
| SWE-20.3 | Write a verifiable release note | A release note identifies the affected command and describes its corrected behavior in terms users can verify. |
| SWE-20.4 | Hand off a reproducible fix | Pairing the release tag with a runnable regression case lets the next maintainer verify the shipped fix. |

Videos are published on the channel as each one is released.

## Labs / assignments

- Take a small Python command-line application through a feature request. Write acceptance examples, implement the change on a Git branch, and prepare a reviewable diff.
- Add characterization tests with pytest and property tests with Hypothesis before replacing a storage implementation. Demonstrate compatibility on existing data.
- Review a candidate patch generated by a local coding model through llama.cpp. Write independent tests, identify unsupported assumptions, and record which edits you accept.
- Package the application with a pinned environment and a CI workflow. Build from a clean checkout and compare the produced version and test results.
- Use Podman to rehearse a release and rollback with a local database. Verify that records written during the staged rollout remain readable afterward.

## Readings

- Ian Sommerville. *Software Engineering*, 10th edition.
- Martin Fowler. *Refactoring: Improving the Design of Existing Code*, 2nd edition.

---

Part of Engineering with Dr. Nemari · YouTube: @DrNemari · nawahmedia.com/channels/dr-nemari/
