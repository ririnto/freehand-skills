import Std

namespace InstallerPreflight

inductive Kind where
  | missing | link | dangling | file | directory
  deriving DecidableEq, Repr

structure Slot where
  kind : Kind
  value : String
  target : String
  deriving DecidableEq, Repr

def occupied (kind : Kind) : Bool :=
  kind == .file || kind == .directory

def preflight : List Slot → Bool
  | [] => true
  | slot :: rest => !occupied slot.kind && preflight rest

def updated (slot : Slot) : Slot :=
  { slot with kind := .link, value := slot.target }

def install (slots : List Slot) : Nat × List Slot :=
  if preflight slots then (0, slots.map updated) else (1, slots)

theorem preflight_iff (slots : List Slot) :
    preflight slots = true ↔
      ∀ slot ∈ slots, slot.kind ≠ .file ∧ slot.kind ≠ .directory := by
  induction slots with
  | nil => simp [preflight]
  | cons slot rest ih =>
      cases hk : slot.kind <;>
        simp [preflight, occupied, hk, ih]

theorem collisionPreservesAll (slots : List Slot)
    (collision : ∃ slot ∈ slots, slot.kind = .file ∨ slot.kind = .directory) :
    install slots = (1, slots) := by
  obtain ⟨slot, hs, hok⟩ := collision
  have hfalse : preflight slots = false := by
    by_cases h : preflight slots = true
    · have hsafe := (preflight_iff slots).mp h slot hs
      rcases hok with hf | hd
      · exact False.elim (hsafe.1 hf)
      · exact False.elim (hsafe.2 hd)
    · cases q : preflight slots <;> simp_all
  simp [install, hfalse]

theorem acceptsAllSafe (slots : List Slot)
    (safe : ∀ slot ∈ slots, slot.kind ≠ .file ∧ slot.kind ≠ .directory) :
    install slots = (0, slots.map updated) := by
  simp [install, (preflight_iff slots).mpr safe]

theorem targetForEveryAcceptedSlot (slots : List Slot)
    (safe : ∀ slot ∈ slots, slot.kind ≠ .file ∧ slot.kind ≠ .directory) :
    (install slots).2 =
      slots.map (fun slot => { kind := .link, value := slot.target, target := slot.target }) := by
  rw [acceptsAllSafe slots safe]
  rfl

#print axioms preflight_iff
#print axioms collisionPreservesAll
#print axioms acceptsAllSafe
#print axioms targetForEveryAcceptedSlot

end InstallerPreflight
