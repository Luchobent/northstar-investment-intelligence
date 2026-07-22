CREATE TABLE `watchlist_items` (
	`id` text PRIMARY KEY NOT NULL,
	`owner_email` text NOT NULL,
	`symbol` text NOT NULL,
	`asset_type` text NOT NULL,
	`thesis` text,
	`alert_above_micros` integer,
	`alert_below_micros` integer,
	`active` integer DEFAULT true NOT NULL,
	`created_at` integer NOT NULL,
	`updated_at` integer NOT NULL
);
--> statement-breakpoint
CREATE UNIQUE INDEX `watchlist_owner_symbol_unique` ON `watchlist_items` (`owner_email`,`symbol`);--> statement-breakpoint
CREATE INDEX `watchlist_owner_idx` ON `watchlist_items` (`owner_email`,`active`);
--> statement-breakpoint
INSERT OR IGNORE INTO `sources` (`id`,`name`,`url`,`domain`,`source_type`,`jurisdiction`,`trust_score`,`active`,`created_at`) VALUES
('source-fed','Federal Reserve','https://www.federalreserve.gov/feeds/press_monetary.xml','federalreserve.gov','official','US',100,1,1784737433000),
('source-sec','SEC EDGAR','https://data.sec.gov/submissions/','sec.gov','filing','US',100,1,1784737433000),
('source-bls','BLS Public Data API','https://api.bls.gov/publicAPI/v2/timeseries/data/','bls.gov','official','US',100,1,1784737433000);
--> statement-breakpoint
INSERT OR IGNORE INTO `articles` (`id`,`slug`,`language`,`section`,`title`,`dek`,`body`,`status`,`signal`,`confidence`,`horizon`,`model`,`prompt_version`,`generation_cost_micros`,`reviewed_by`,`published_at`,`created_at`,`updated_at`) VALUES
('demo-rates','rates-higher-for-longer','en','macro','Rates stay higher for longer. Here is what the market is pricing now.','The next inflation and labor releases will determine whether long-duration assets can sustain their premium.','Demonstration draft. Refresh all observations through approved sources before publication.','review','neutral',82,'months',NULL,'demo-v1',0,NULL,NULL,1784737433000,1784737433000),
('demo-ai','ai-infrastructure-second-cycle','en','companies','AI infrastructure enters its second investment cycle','Capital spending is broadening from accelerators toward power, networking and cooling.','Demonstration draft. Verify company claims against filings before publication.','review','constructive',88,'years',NULL,'demo-v1',0,NULL,NULL,1784737433000,1784737433000),
('demo-miami','miami-inventory-divergence','en','miami','Miami inventory is rising—but not evenly','Building age, insurance exposure and neighborhood supply matter more than the metro headline.','Demonstration draft. Property-level diligence remains mandatory.','review','selective',76,'months',NULL,'demo-v1',0,NULL,NULL,1784737433000,1784737433000);
