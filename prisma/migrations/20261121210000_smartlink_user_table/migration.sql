DO $$
BEGIN
  IF to_regclass('"User"') IS NOT NULL AND to_regclass('"SmartLinkUser"') IS NOT NULL THEN
    RAISE EXCEPTION 'Both User and SmartLinkUser tables exist; refusing to guess which records to migrate.';
  END IF;

  IF to_regclass('"SmartLinkUser"') IS NULL THEN
    IF to_regclass('"User"') IS NULL THEN
      RAISE EXCEPTION 'User table not found; cannot migrate existing SmartLink accounts.';
    END IF;

    ALTER TABLE "User" RENAME TO "SmartLinkUser";
  END IF;

  IF EXISTS (
    SELECT 1
    FROM pg_type t
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = current_schema() AND t.typname = 'UserRole'
  ) AND NOT EXISTS (
    SELECT 1
    FROM pg_type t
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = current_schema() AND t.typname = 'SmartLinkUserRole'
  ) THEN
    ALTER TYPE "UserRole" RENAME TO "SmartLinkUserRole";
  ELSIF NOT EXISTS (
    SELECT 1
    FROM pg_type t
    JOIN pg_namespace n ON n.oid = t.typnamespace
    WHERE n.nspname = current_schema() AND t.typname = 'SmartLinkUserRole'
  ) THEN
    RAISE EXCEPTION 'Neither UserRole nor SmartLinkUserRole enum exists.';
  END IF;

  IF EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = to_regclass('"SmartLinkUser"') AND conname = 'User_pkey'
  ) THEN
    ALTER TABLE "SmartLinkUser" RENAME CONSTRAINT "User_pkey" TO "SmartLinkUser_pkey";
  END IF;

  IF EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conrelid = to_regclass('"SmartLinkUser"') AND conname = 'User_email_key'
  ) THEN
    ALTER TABLE "SmartLinkUser" RENAME CONSTRAINT "User_email_key" TO "SmartLinkUser_email_key";
  END IF;

  IF to_regclass('"User_email_idx"') IS NOT NULL
     AND to_regclass('"SmartLinkUser_email_idx"') IS NULL THEN
    ALTER INDEX "User_email_idx" RENAME TO "SmartLinkUser_email_idx";
  END IF;
END $$;
