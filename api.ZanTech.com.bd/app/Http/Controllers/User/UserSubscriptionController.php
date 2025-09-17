<?php

namespace App\Http\Controllers\User;

use App\Helpers\HttpResponseHelper;
use App\Http\Controllers\Controller;
use App\Services\User\UserSubscriptionService;
use Illuminate\Http\Request;

class UserSubscriptionController extends Controller
{
    public function store(Request $request)
    {
        $subscribe =  UserSubscriptionService::store($request);
        return  HttpResponseHelper::successResponse("Subscription successful! Thank you for subscribing", $subscribe, 200);
    }
    
  
   
     
}
