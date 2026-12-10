-- Preserve the edited cards and uploaded logos while moving their CMS section to Home.
UPDATE "PageSection"
SET "pageKey" = 'home', "updatedAt" = CURRENT_TIMESTAMP
WHERE "pageKey" = 'about' AND "sectionKey" = 'capabilities';
