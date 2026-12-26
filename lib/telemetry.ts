import * as Sentry from "@sentry/nextjs";
type Operation="repository_analysis"|"storyboard_generation"|"media_submission"|"export_request";
export function reportOperation(operation:Operation,outcome:"succeeded"|"failed",durationMs:number){Sentry.logger.info("pitchforge.operation",{operation,outcome,duration_ms:Math.round(durationMs)});Sentry.metrics.count("pitchforge.operation",1,{attributes:{operation,outcome}});Sentry.metrics.distribution("pitchforge.operation.duration",durationMs,{unit:"millisecond",attributes:{operation,outcome}})}
export function reportOperationFailure(operation:Operation,error:unknown){Sentry.withScope(scope=>{scope.setTag("pitchforge.operation",operation);scope.setLevel("error");Sentry.captureException(error)})}
