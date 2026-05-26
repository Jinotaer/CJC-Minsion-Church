<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserHasPermission
{
    public function handle(Request $request, Closure $next, string ...$permissions): Response
    {
        $user = $request->user();

        if (! $user) {
            return $this->unauthenticatedResponse($request);
        }

        if (! $user->hasAllPermissions(...$permissions)) {
            return $this->forbiddenResponse($request);
        }

        return $next($request);
    }

    private function unauthenticatedResponse(Request $request): Response
    {
        if ($request->expectsJson() || $request->is('backend/*')) {
            return new JsonResponse([
                'message' => 'Unauthenticated.',
            ], Response::HTTP_UNAUTHORIZED);
        }

        abort(Response::HTTP_UNAUTHORIZED);
    }

    private function forbiddenResponse(Request $request): Response
    {
        if ($request->expectsJson() || $request->is('backend/*')) {
            return new JsonResponse([
                'message' => 'Forbidden.',
            ], Response::HTTP_FORBIDDEN);
        }

        abort(Response::HTTP_FORBIDDEN);
    }
}
