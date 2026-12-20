---- MODULE Gate ----
VARIABLE phase
Init == phase = "Draft"
Approve == phase = "Draft" /\ phase' = "Approved"
Publish == phase = "Approved" /\ phase' = "Live"
Reset == phase = "Live" /\ phase' = "Draft"
Next == Approve \/ Publish \/ Reset
Spec == Init /\ [][Next]_phase
Authorized == [][phase' = "Live" => phase = "Approved"]_phase
====
