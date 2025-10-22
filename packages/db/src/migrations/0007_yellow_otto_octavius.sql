PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_process_input` (
	`productId` text NOT NULL,
	`processId` text NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`processId`) REFERENCES `process`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_process_input`("productId", "processId") SELECT "productId", "processId" FROM `process_input`;--> statement-breakpoint
DROP TABLE `process_input`;--> statement-breakpoint
ALTER TABLE `__new_process_input` RENAME TO `process_input`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_process_instance` (
	`id` text PRIMARY KEY NOT NULL,
	`process_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`process_id`) REFERENCES `process`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_process_instance`("id", "process_id", "created_at", "updated_at") SELECT "id", "process_id", "created_at", "updated_at" FROM `process_instance`;--> statement-breakpoint
DROP TABLE `process_instance`;--> statement-breakpoint
ALTER TABLE `__new_process_instance` RENAME TO `process_instance`;--> statement-breakpoint
CREATE TABLE `__new_process_output` (
	`productId` text NOT NULL,
	`processId` text NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`processId`) REFERENCES `process`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_process_output`("productId", "processId") SELECT "productId", "processId" FROM `process_output`;--> statement-breakpoint
DROP TABLE `process_output`;--> statement-breakpoint
ALTER TABLE `__new_process_output` RENAME TO `process_output`;--> statement-breakpoint
CREATE TABLE `__new_process_produces` (
	`productId` text NOT NULL,
	`process_instance_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`process_instance_id`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_process_produces`("productId", "process_instance_id", "created_at", "updated_at") SELECT "productId", "process_instance_id", "created_at", "updated_at" FROM `process_produces`;--> statement-breakpoint
DROP TABLE `process_produces`;--> statement-breakpoint
ALTER TABLE `__new_process_produces` RENAME TO `process_produces`;--> statement-breakpoint
CREATE TABLE `__new_process_uses` (
	`productId` text NOT NULL,
	`process_instance_id` text NOT NULL,
	`costCents` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE cascade,
	FOREIGN KEY (`process_instance_id`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_process_uses`("productId", "process_instance_id", "costCents", "created_at", "updated_at") SELECT "productId", "process_instance_id", "costCents", "created_at", "updated_at" FROM `process_uses`;--> statement-breakpoint
DROP TABLE `process_uses`;--> statement-breakpoint
ALTER TABLE `__new_process_uses` RENAME TO `process_uses`;