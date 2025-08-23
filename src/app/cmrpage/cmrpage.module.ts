import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';

import { CMRpageRoutingModule } from './cmrpage-routing.module';
import { DashboardComponent } from './dashboard/dashboard.component';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { SettingComponent } from './setting/setting.component';
import { MasterLeadComponent } from './master-lead/master-lead.component';
import { GroupComponent } from './setting/group/group.component';
import { MasterDataComponent } from './setting/master-data/master-data.component';
import { RolesPermissionsComponent } from './setting/roles-permissions/roles-permissions.component';
import { UserCreationComponent } from './setting/user-creation/user-creation.component';

@NgModule({
  declarations: [
    DashboardComponent,
    MainLayoutComponent,
    SettingComponent,
    MasterLeadComponent,
    GroupComponent,
    MasterDataComponent,
    RolesPermissionsComponent,
    UserCreationComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    HttpClientModule,
    CMRpageRoutingModule,
    NgbModule
  ]
})
export class CMRpageModule { }
