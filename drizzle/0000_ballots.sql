CREATE TABLE ballots (
  first_id INTEGER NOT NULL,
  second_id INTEGER NOT NULL,
  arena TEXT NOT NULL CHECK (arena IN ('neutral', 'city', 'ocean')),
  prep TEXT NOT NULL CHECK (prep IN ('none', 'week', 'year')),
  voter TEXT NOT NULL,
  choice INTEGER NOT NULL,
  CHECK (first_id > 0 AND first_id < second_id),
  CHECK (choice = first_id OR choice = second_id),
  PRIMARY KEY (first_id, second_id, arena, prep, voter)
) WITHOUT ROWID;
--> statement-breakpoint
CREATE INDEX ballot_totals ON ballots (first_id, second_id, arena, prep, choice);
