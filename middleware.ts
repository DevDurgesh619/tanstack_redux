import { jwtVerify } from 'jose'
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { secretKey } from '@/lib/secret';
export async function middleware(req:NextRequest){
   const pathname = req.nextUrl.pathname
    try{
      const token = req.cookies.get("token")?.value
      if(!token || typeof token!== "string"){
        return NextResponse.redirect(new URL("/signin", req.url))

      }
        const {payload} = await jwtVerify(token,secretKey);  
            const role = payload.role
            if(pathname.startsWith("/admin-dashboard")){
              if(role!=="ADMIN"){
                NextResponse.redirect(new URL("/dashboard"))
              }
            }
            if(pathname.startsWith("/dashboard")){
              if(role!=="USER"){
                NextResponse.redirect(new URL("/admin-dashboard"))
              }
            }
        return NextResponse.next()
    }

    catch(e){
      return NextResponse.redirect(new URL("/signin",req.url))
    }
}
export const config = {
  matcher: ['/dashboard/:path*','/admin-dashboard/:path*','/api/todos/:path*']
}