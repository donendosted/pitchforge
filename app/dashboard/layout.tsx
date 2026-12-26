import {auth} from "@clerk/nextjs/server";import {Nav} from "@/components/nav";
export default async function Layout({children}:{children:React.ReactNode}){await auth.protect();return <><Nav/><main className="mx-auto max-w-7xl px-6 pb-16">{children}</main></>}
