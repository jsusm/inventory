CREATE TABLE `product` (
	`id` text PRIMARY KEY NOT NULL,
	`name` text NOT NULL,
	`description` text,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE TABLE `product_batch` (
	`id` text PRIMARY KEY NOT NULL,
	`quantity` real,
	`cost_us_cents` integer,
	`exchange_rate_cents` integer,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
