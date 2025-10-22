PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_process_input` (
	`productId` text NOT NULL,
	`processId` text NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_process_input`("productId", "processId") SELECT "productId", "processId" FROM `process_input`;--> statement-breakpoint
DROP TABLE `process_input`;--> statement-breakpoint
ALTER TABLE `__new_process_input` RENAME TO `process_input`;--> statement-breakpoint
PRAGMA foreign_keys=ON;--> statement-breakpoint
CREATE TABLE `__new_process_output` (
	`productId` text NOT NULL,
	`processId` text NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_process_output`("productId", "processId") SELECT "productId", "processId" FROM `process_output`;--> statement-breakpoint
DROP TABLE `process_output`;--> statement-breakpoint
ALTER TABLE `__new_process_output` RENAME TO `process_output`;--> statement-breakpoint
CREATE TABLE `__new_process_produces` (
	`productId` text NOT NULL,
	`processId` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_process_produces`("productId", "processId", "created_at", "updated_at") SELECT "productId", "processId", "created_at", "updated_at" FROM `process_produces`;--> statement-breakpoint
DROP TABLE `process_produces`;--> statement-breakpoint
ALTER TABLE `__new_process_produces` RENAME TO `process_produces`;--> statement-breakpoint
CREATE TABLE `__new_process_uses` (
	`productId` text NOT NULL,
	`processId` text NOT NULL,
	`costCents` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
INSERT INTO `__new_process_uses`("productId", "processId", "costCents", "created_at", "updated_at") SELECT "productId", "processId", "costCents", "created_at", "updated_at" FROM `process_uses`;--> statement-breakpoint
DROP TABLE `process_uses`;--> statement-breakpoint
ALTER TABLE `__new_process_uses` RENAME TO `process_uses`;