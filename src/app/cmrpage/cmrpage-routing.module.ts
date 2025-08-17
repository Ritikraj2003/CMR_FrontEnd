import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

import { AuthGuard } from '../guards/auth.guard';
import { RoleGuard } from '../guards/role.guard';
import { MainLayoutComponent } from './main-layout/main-layout.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { SettingComponent } from './setting/setting.component';
import { MasterLeadComponent } from './master-lead/master-lead.component';
import { GroupComponent } from './setting/group/group.component';
import { MasterDataComponent } from './setting/master-data/master-data.component';
import { RolesPermissionsComponent } from './setting/roles-permissions/roles-permissions.component';
import { UserCreationComponent } from './setting/user-creation/user-creation.component';

const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
      { path: 'dashboard', component: DashboardComponent },
      { 
        path: 'setting', 
        component: SettingComponent,
        children: [
          { path: '', redirectTo: 'group', pathMatch: 'full' },
          { path: 'group', component: GroupComponent },
          { path: 'master-data', component: MasterDataComponent },
          { path: 'roles-permissions', component: RolesPermissionsComponent },
          { path: 'user-creation', component: UserCreationComponent }
        ]
      },
      { path: 'master-lead', component: MasterLeadComponent },
      // Add other sidebar routes here
    ]
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class CMRpageRoutingModule { }
