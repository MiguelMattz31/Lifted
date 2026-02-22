import { type NextRequest } from 'next/server'
import { updateSession } from '@/lib/supabase/middleware'

export async function middleware(request: NextRequest) {
    return await updateSession(request)
}

export const config = {
    matcher: [
        /*
         * Corresponde a todas as rotas, exceto aquelas que começam com:
         * - _next/static  (arquivos estáticos)
         * - _next/image   (otimização de imagens)
         * - favicon.ico   (favicon)
         * Inclui rotas com parâmetros de busca como /api/auth?code=...
         */
        '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
    ],
}
