-- A slot can have only one active hold at a time.
CREATE UNIQUE INDEX one_active_hold_per_slot
ON holds (slot_id)
WHERE status = 'active';