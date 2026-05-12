import { relations } from "drizzle-orm";
import { pgTable, text, timestamp } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { nanoid } from "nanoid";
import { z } from "zod";
import { organization } from "./account";
import { backups } from "./backups";

export const DESTINATION_TYPES = ["s3", "sftp"] as const;
export type DestinationType = (typeof DESTINATION_TYPES)[number];

export const destinations = pgTable("destination", {
	destinationId: text("destinationId")
		.notNull()
		.primaryKey()
		.$defaultFn(() => nanoid()),
	name: text("name").notNull(),
	// S3-compatible fields
	provider: text("provider"),
	accessKey: text("accessKey").notNull().default(""),
	secretAccessKey: text("secretAccessKey").notNull().default(""),
	bucket: text("bucket").notNull().default(""),
	region: text("region").notNull().default(""),
	endpoint: text("endpoint").notNull().default(""),
	// Destination type
	destinationType: text("destinationType")
		.$type<DestinationType>()
		.notNull()
		.default("s3"),
	// SFTP-specific fields
	sftpHost: text("sftpHost"),
	sftpPort: text("sftpPort"),
	sftpUser: text("sftpUser"),
	sftpPassword: text("sftpPassword"),
	sftpKeyPath: text("sftpKeyPath"),
	sftpPath: text("sftpPath"),
	organizationId: text("organizationId")
		.notNull()
		.references(() => organization.id, { onDelete: "cascade" }),
	createdAt: timestamp("createdAt").notNull().defaultNow(),
});

export const destinationsRelations = relations(
	destinations,
	({ many, one }) => ({
		backups: many(backups),
		organization: one(organization, {
			fields: [destinations.organizationId],
			references: [organization.id],
		}),
	}),
);

const createSchema = createInsertSchema(destinations, {
	destinationId: z.string(),
	name: z.string().min(1),
	provider: z.string().optional().nullable(),
	destinationType: z.enum(DESTINATION_TYPES).default("s3"),
	accessKey: z.string().default(""),
	bucket: z.string().default(""),
	endpoint: z.string().default(""),
	secretAccessKey: z.string().default(""),
	region: z.string().default(""),
	sftpHost: z.string().optional().nullable(),
	sftpPort: z.string().optional().nullable(),
	sftpUser: z.string().optional().nullable(),
	sftpPassword: z.string().optional().nullable(),
	sftpKeyPath: z.string().optional().nullable(),
	sftpPath: z.string().optional().nullable(),
});

export const apiCreateDestination = createSchema
	.pick({
		name: true,
		provider: true,
		destinationType: true,
		accessKey: true,
		bucket: true,
		region: true,
		endpoint: true,
		secretAccessKey: true,
		sftpHost: true,
		sftpPort: true,
		sftpUser: true,
		sftpPassword: true,
		sftpKeyPath: true,
		sftpPath: true,
	})
	.extend({
		serverId: z.string().optional(),
	});

export const apiFindOneDestination = z.object({
	destinationId: z.string().min(1),
});

export const apiRemoveDestination = createSchema
	.pick({
		destinationId: true,
	})
	.required();

export const apiUpdateDestination = createSchema
	.pick({
		name: true,
		accessKey: true,
		bucket: true,
		region: true,
		endpoint: true,
		secretAccessKey: true,
		destinationId: true,
		provider: true,
		destinationType: true,
		sftpHost: true,
		sftpPort: true,
		sftpUser: true,
		sftpPassword: true,
		sftpKeyPath: true,
		sftpPath: true,
	})
	.extend({
		serverId: z.string().optional(),
	});
