CREATE TABLE `process` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`description` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `process_input` (
	`productId` integer NOT NULL,
	`processId` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `process_instance` (
	`id` text PRIMARY KEY NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `process_output` (
	`productId` integer NOT NULL,
	`processId` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `process_produces` (
	`productId` integer NOT NULL,
	`processId` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
CREATE TABLE `process_uses` (
	`productId` integer NOT NULL,
	`processId` integer NOT NULL,
	`costCents` integer NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`productId`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE no action,
	FOREIGN KEY (`processId`) REFERENCES `process_instance`(`id`) ON UPDATE no action ON DELETE no action
);
--> statement-breakpoint
PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_product_batch` (
	`id` text PRIMARY KEY NOT NULL,
	`quantity` real DEFAULT 0 NOT NULL,
	`cost_us_cents` integer NOT NULL,
	`exchange_rate_cents` integer NOT NULL,
	`product_id` text NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL,
	FOREIGN KEY (`product_id`) REFERENCES `product`(`id`) ON UPDATE no action ON DELETE cascade
);
--> statement-breakpoint
INSERT INTO `__new_product_batch`("id", "quantity", "cost_us_cents", "exchange_rate_cents", "product_id", "created_at", "updated_at") SELECT "id", "quantity", "cost_us_cents", "exchange_rate_cents", "product_id", "created_at", "updated_at" FROM `product_batch`;--> statement-breakpoint
DROP TABLE `product_batch`;--> statement-breakpoint
ALTER TABLE `__new_product_batch` RENAME TO `product_batch`;--> statement-breakpoint
PRAGMA foreign_keys=ON;