"use client";
import * as Sentry from "@sentry/nextjs";import {useEffect} from "react";
export default function GlobalError({error}:{error:Error & {digest?:string}}){useEffect(()=>{Sentry.captureException(error)},[error]);return <html><body className="grid min-h-screen place-items-center bg-[#0a0a0a] text-white"><main className="text-center"><p className="text-sm text-zinc-500">PitchForge encountered an unexpected error.</p><button className="mt-4 rounded-full bg-white px-5 py-2 text-sm text-black" onClick={()=>location.reload()}>Try again</button></main></body></html>}
