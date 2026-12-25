import {Nav} from "@/components/nav";export default function Layout({children}:{children:React.ReactNode}){return <><Nav/><main className="mx-auto max-w-7xl px-6 pb-16">{children}</main></>}
