<?php

namespace App\Services\Admin;

use App\Helpers\HttpResponseHelper;
use App\Helpers\ImageHelpers;
use App\Models\SEO;
use App\Models\Subscribe;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\File;

class SubscribeService
{

    public static function getAll( )
    {
        try { 
            return Subscribe::all();
        } catch (\Throwable $th) {
            return HttpResponseHelper::errorResponse([$th->getMessage()], 500);
        }
    }

    // delete single SEO
    public static function destroy($id)
    {
        try {
            $subscribe = Subscribe::findOrFail($id); 
            return     $subscribe->delete();;
        } catch (\Throwable $th) {
            return HttpResponseHelper::errorResponse([$th->getMessage()], 500);
        }
    }
}
