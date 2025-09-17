<?php

namespace App\Services\User;

use App\Helpers\HttpResponseHelper;
use App\Models\Subscribe;

class UserSubscriptionService
{

    /* get all HomepageBlog */
    public static function store($request )
    {
        try {
            $emailFind = Subscribe::where( 'email',   $request->email)->first();
            if ($emailFind) {
                return HttpResponseHelper::errorResponse(['Email already exists'], 400);
            } 
            return Subscribe::create(["email"=>$request->email]);
        } catch (\Throwable $th) {
            return HttpResponseHelper::errorResponse([$th->getMessage()], 500);
        }
    }
 
}
