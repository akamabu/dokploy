ALTER TABLE "destination" ADD COLUMN "destinationType" text DEFAULT 's3' NOT NULL;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "sftpHost" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "sftpPort" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "sftpUser" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "sftpPassword" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "sftpKeyPath" text;--> statement-breakpoint
ALTER TABLE "destination" ADD COLUMN "sftpPath" text;
