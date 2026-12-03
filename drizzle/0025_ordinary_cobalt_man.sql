ALTER TABLE `inquiry` ADD `notify_status` text DEFAULT 'pending' NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiry` ADD `notify_email_id` text;--> statement-breakpoint
ALTER TABLE `inquiry` ADD `notify_attempts` integer DEFAULT 0 NOT NULL;--> statement-breakpoint
ALTER TABLE `inquiry` ADD `notify_error` text;--> statement-breakpoint
ALTER TABLE `inquiry` ADD `notify_last_attempt` integer;--> statement-breakpoint
UPDATE `inquiry` SET `notify_status` = 'sent', `notify_attempts` = 1, `notify_last_attempt` = `created_at`;--> statement-breakpoint