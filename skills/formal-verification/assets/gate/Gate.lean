inductive Phase where
  | draft | approved | live

inductive Step : Phase → Phase → Prop where
  | approve : Step .draft .approved
  | publish : Step .approved .live
  | reset : Step .live .draft

theorem authorized {p : Phase} (h : Step p .live) : p = .approved := by
  cases h
  rfl
