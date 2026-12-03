import * as Sentry from "@sentry/node";


Sentry.init({
  dsn: "https://eb64555432d4485a0fc33aabdeaa077e@o4511760670588928.ingest.us.sentry.io/4511761552310272",
  integrations: [
   
    Sentry.mongooseIntegration(),
  ],
});