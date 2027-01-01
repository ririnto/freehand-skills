---- MODULE Installer ----
EXTENDS Json, Naturals

Evidence == JsonDeserialize("runs.json")
Runs == {Evidence.runs[i] : i \in DOMAIN Evidence.runs}
Kinds == {"missing", "link", "dangling", "file", "directory", "owned"}
Owned(entry, i) == entry.kind = "link" /\ entry.value = Evidence.targets[i]
Inputs(run) == [i \in DOMAIN run.before |->
    IF Owned(run.before[i], i) THEN "owned" ELSE run.before[i].kind]
ASSUME {Inputs(run) : run \in Runs} = [1..2 -> Kinds]

VARIABLE run
Init == run \in Runs
Next == UNCHANGED run

Preflight ==
    IF \E i \in 1..2 : Inputs(run)[i] \in {"file", "directory"}
    THEN run.code = 1 /\ run.after = run.before
    ELSE run.code = 0 /\ run.after = [i \in 1..2 |->
        [kind |-> "link", value |-> Evidence.targets[i]]]
Removal == run.removed = [i \in 1..2 |->
    IF Owned(run.after[i], i) THEN [kind |-> "missing", value |-> ""] ELSE run.after[i]]
====
