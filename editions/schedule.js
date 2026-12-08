/* The automatic daily edition runs one week at a time, and only with Charlotte's OK.
   A scheduled task makes and fact-checks an edition each morning at 6:00 while today is
   on or before approvedThrough; after that it does nothing. On the last approved day,
   For You shows a banner asking to renew.

   To renew, in a Claude session in this folder: move approvedThrough 7 days past today's
   date (or past the old approvedThrough, if that is still ahead), set approvedOn to today,
   and commit. Charlotte approves every week; never renew without being asked. */
window.COMPASS_SCHEDULE = {
  approvedOn: "2026-12-08",
  approvedThrough: "2026-12-15"
};
