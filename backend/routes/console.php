<?php

use App\Console\Commands\ExpireSupplierInquiries;
use Illuminate\Support\Facades\Schedule;

Schedule::command(ExpireSupplierInquiries::class)->hourly();
