PRAGMA foreign_keys=OFF;--> statement-breakpoint
CREATE TABLE `__new_product_batch` (
	`id` text PRIMARY KEY NOT NULL,
	`quantity` real NOT NULL,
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