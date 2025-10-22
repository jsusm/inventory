PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_process_produces` (
	`productId` text NOT NULL,
	`process_instance_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`process_instance_id`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_process_produces`("productId", "process_instance_id", "created_at", "updated_at") SELECT "productId", "process_instance_id", "created_at", "updated_at" FROM `process_produces`;--> statement-breakpoint
DROP TABLE `process_produces`;--> statement-breakpoint
ALTER TABLE `__new_process_produces` RENAME TO `process_produces`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_process_uses` (
	`productId` text NOT NULL,
	`process_instance_id` text NOT NULL,
	`costCents` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`process_instance_id`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_process_uses`("productId", "process_instance_id", "costCents", "created_at", "updated_at") SELECT "productId", "process_instance_id", "costCents", "created_at", "updated_at" FROM `process_uses`;--> statement-breakpoint
DROP TABLE `process_uses`;--> statement-breakpoint
ALTER TABLE `__new_process_uses` RENAME TO `process_uses`;--> statement-breakpoint
ALTER TABLE `process_instance` ADD `process_id` text NOT NULL REFERENCES process(id);