import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';

import { CMRpageRoutingModule } from './cmrpage-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { SettingComponent } from './setting/setting.component';
import { MasterLeadComponent } from './master-lead/master-lead.component';


@NgModule({
  declarations: [
 
  
    DashboardComponent,
         MainLayoutComponent,
         SettingComponent,
         MasterLeadComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    HttpClientModule,
    CMRpageRoutingModule
  ]
})
export class CMRpageModule { }
