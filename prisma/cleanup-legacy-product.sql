-- Destructive. Back up first and review before applying to an existing database.
-- Use only after retiring clients that still depend on these columns.
BEGIN;
ALTER TABLE "Product"
  DROP COLUMN IF EXISTS "rating",
  DROP COLUMN IF EXISTS "reviewCount",
  DROP COLUMN IF EXISTS "isBestseller";
COMMIT;
