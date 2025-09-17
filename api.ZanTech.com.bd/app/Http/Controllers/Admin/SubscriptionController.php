<?php

namespace App\Http\Controllers\Admin;

use App\Helpers\HttpResponseHelper;
use App\Http\Controllers\Controller;
use App\Services\Admin\SubscribeService;
use Illuminate\Http\Request;

class SubscriptionController extends Controller
{
    public function index( )
    {
        $seos = SubscribeService::getAll();
        return  HttpResponseHelper::successResponse("successfully show subscribe email", $seos, 200);
    }
     
    public function destroy($id)
    {
        SubscribeService::destroy($id);
        return   HttpResponseHelper::successResponse("Delete subscribe email", null, 200);
    }
}
